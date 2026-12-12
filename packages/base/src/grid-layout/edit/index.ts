// The grid layout's editor: an opt-in module, so a layout that is only shown and navigated does
// not ship the editing code. `<GridLayout editor={gridEditor()} editing>`.
import { createSignal, createEffect } from "solid-js";
import { gridAreaLabel, gridColWidth, gridRect, type Direction, type GridArea, type GridRect } from "@tvui-kit/core";
import { moveArea, nudgeArea, resizeArea, type GridEditOptions } from "@tvui-kit/core/grid-edit";
import type { GridEditActive, GridEditor, GridEditSession, GridEditTarget } from "../GridLayout";

export interface GridEditorOptions extends Omit<GridEditOptions, "cols"> {
  /** The corner of an item, in pixels, where a pointer press resizes it instead of moving it. Default 48. */
  grip?: number;
}

const DIRECTIONS: Record<string, Direction> = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };

const sameLayout = (a: readonly GridArea[], b: readonly GridArea[]) =>
  a.length === b.length &&
  a.every((x) => {
    const y = b.find((o) => o.id === x.id);
    return !!y && y.col === x.col && y.row === x.row && (y.colSpan ?? 1) === (x.colSpan ?? 1) && (y.rowSpan ?? 1) === (x.rowSpan ?? 1);
  });

interface Drag {
  id: string;
  mode: "move" | "resize";
  grabX: number;
  grabY: number;
  start: GridRect;
  rect: GridRect;
  base: readonly GridArea[];
  moved: boolean;
}

/**
 * Makes a {@link GridLayout} editable. With the remote: OK picks the focused item up, the arrows
 * move it a cell at a time and the others make room; OK again switches to resizing, where the
 * arrows grow and shrink it; a third OK drops it. Shift with an arrow resizes at once. Back
 * (or Escape) puts it back. With a pointer: drag an item to move it, drag its bottom-right corner
 * to resize it. Each step is announced, and only a drop calls `onAreasChange`.
 */
export function gridEditor(options: GridEditorOptions = {}): GridEditor {
  return (target: GridEditTarget): GridEditSession => {
    const [active, setActive] = createSignal<GridEditActive | null>(null);
    const [preview, setPreview] = createSignal<readonly GridArea[] | null>(null);
    const [drag, setDrag] = createSignal<Drag | null>(null);
    const opts = (): GridEditOptions => ({ ...options, cols: target.metrics().cols });
    const name = (id: string) => target.label(id) ?? "Item";
    const place = (areas: readonly GridArea[], id: string) => {
      const area = areas.find((a) => a.id === id);
      return area ? gridAreaLabel(undefined, area) : "";
    };

    const cancel = () => {
      if (!active()) return;
      setActive(null);
      setPreview(null);
      setDrag(null);
    };
    const commit = () => {
      const id = active()?.id;
      const next = preview();
      setActive(null);
      setPreview(null);
      setDrag(null);
      if (!id || !next) return;
      if (!sameLayout(next, target.areas())) target.commit([...next]);
      target.announce(`${name(id)} dropped, ${place(next, id)}`);
    };
    // Editing turned off midway: put everything back.
    createEffect(target.editing, (on) => {
      if (!on) cancel();
    });

    return {
      preview,
      active,
      drag: () => {
        const d = drag();
        return d && d.moved ? { id: d.id, rect: d.rect } : null;
      },
      cancel,
      keyDown(id, e) {
        if (!target.editing() || drag()) return false;
        const now = active();
        if (now && now.id !== id) cancel();
        const current = active();
        if (e.key === "Enter") {
          if (!current) {
            setActive({ id, mode: "move" });
            setPreview(target.areas());
            target.announce(`${name(id)} picked up, ${place(target.areas(), id)}. Arrows move it, OK resizes it, Back puts it back.`);
          } else if (current.mode === "move") {
            setActive({ id, mode: "resize" });
            target.announce(`Resizing ${name(id)}. Arrows resize it, OK drops it.`);
          } else commit();
          return true;
        }
        if (e.key === "Escape" || e.key === "Back") {
          if (!current) return false;
          cancel();
          target.announce(`${name(id)} put back`);
          return true;
        }
        const direction = DIRECTIONS[e.key];
        if (!direction) return false;
        if (!current && !e.shift) return false;
        const mode = e.shift ? "resize" : current!.mode;
        const from = preview() ?? target.areas();
        const next = nudgeArea(from, id, direction, mode, opts());
        if (current) {
          setPreview(next);
        } else {
          // Shift with an arrow on an item that is not picked up: a resize, saved at once.
          if (!sameLayout(next, from)) target.commit([...next]);
        }
        target.announce(place(next, id));
        return true;
      },
      pointerDown(id, e) {
        if (!target.editing()) return false;
        if (active() && active()!.id !== id) cancel();
        const area = target.areas().find((a) => a.id === id);
        if (!area || area.locked) return false;
        const rect = gridRect(target.metrics(), area);
        const grip = options.grip ?? 48;
        const mode = e.x >= rect.width - grip && e.y >= rect.height - grip ? "resize" : "move";
        setDrag({ id, mode, grabX: e.x, grabY: e.y, start: rect, rect, base: target.areas(), moved: false });
        return true;
      },
      pointerMove(id, e) {
        const d = drag();
        if (!d || d.id !== id) return false;
        if (!d.moved && Math.abs(e.x - d.grabX) < 8 && Math.abs(e.y - d.grabY) < 8) return true;
        const m = target.metrics();
        const gap = m.gap ?? 0;
        const col = gridColWidth(m) + gap;
        const row = m.rowHeight + gap;
        let rect: GridRect;
        let next: GridArea[];
        if (d.mode === "move") {
          // The item follows the pointer, so the point arrives in coordinates of where it was drawn.
          const x = Math.max(0, Math.min(m.width - d.rect.width, d.rect.x + e.x - d.grabX));
          const y = Math.max(0, d.rect.y + e.y - d.grabY);
          rect = { ...d.rect, x, y };
          next = moveArea(d.base, id, { col: Math.round(x / col), row: Math.round(y / row) }, opts());
        } else {
          const width = Math.max(gridColWidth(m), Math.min(m.width - d.start.x, e.x + d.start.width - d.grabX));
          const height = Math.max(m.rowHeight, e.y + d.start.height - d.grabY);
          rect = { ...d.start, width, height };
          next = resizeArea(d.base, id, { colSpan: Math.round((width + gap) / col), rowSpan: Math.round((height + gap) / row) }, opts());
        }
        const was = preview();
        setDrag({ ...d, rect, moved: true });
        setActive({ id, mode: d.mode });
        setPreview(next);
        if (!was || place(was, id) !== place(next, id)) target.announce(place(next, id));
        return true;
      },
      pointerUp(id, e) {
        const d = drag();
        if (!d || d.id !== id) return;
        if (e.canceled || !d.moved) {
          setDrag(null);
          if (d.moved) cancel();
          return;
        }
        commit();
      },
    };
  };
}

export type { GridEditActive, GridEditor, GridEditSession, GridEditTarget } from "../GridLayout";
