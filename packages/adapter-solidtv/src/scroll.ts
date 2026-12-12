// The scroll extension: scroll bars for @solidtv/solid's Row and Column. It reads how far a list has
// scrolled (each frame it moves), moves it to an offset as its own focus scrolling would, and gives
// a bar the mouse (hover, press, drag) and the wheel without moving focus. Opt-in:
// `createRendererWith([scroll], options, target)`, from `@tvui-kit/adapter-solidtv/scroll`.
import { createEffect, createSignal, getOwner, onCleanup, runWithOwner } from "solid-js";
import { Config, ElementNode, activeElement } from "@solidtv/solid";
import { revealScroll, smoothScrollAt, wheelAlong, wheelKind, wheelPixels } from "@tvui-kit/core/scroll-bar";
import type { HostAdapterExtension, HostScroll, HostScrollBarInput, HostScrollMetrics, PointerOptions } from "@tvui-kit/base";
import type { Orientation } from "@tvui-kit/core";
import { clearCursor, holdCursor } from "./cursor";
import { animationFrames, prefersReducedMotion } from "./motion";

/** Wheel events this close together (in milliseconds) are one gesture. */
const GESTURE = 150;

/** What @solidtv/solid's list scrolling (withScrolling) keeps on a Row or a Column. */
interface ListNode extends ElementNode {
  /** Where the list sat before it first scrolled. */
  _initialPosition?: number;
  /** Where its last scroll sent it. */
  _targetPosition?: number;
  /** The parent's place on the stage less the list's, from the first scroll. */
  _screenOffset?: number;
  /** The position it scrolls back to at its start. */
  offset?: number;
}

export const ratio = () => Config.rendererOptions?.deviceLogicalPixelRatio || 1;
const axisOf = (o: Orientation) => (o === "vertical" ? "y" : "x");
const sizeOf = (o: Orientation) => (o === "vertical" ? "height" : "width");
const absOf = (node: ElementNode, o: Orientation) => ((o === "vertical" ? node.lng.absY : node.lng.absX) as number) || 0;

/** Where the list rests in its parent: before its first scroll, or now when it never scrolled. */
const restOf = (node: ListNode, o: Orientation) => node._initialPosition ?? (node[axisOf(o)] as number) ?? 0;

/**
 * Where a list shows, along its axis, in stage pixels: `at`, where its box starts at rest; `end`,
 * where the part that shows ends (its clipping parent's end, else the stage's); `trail`, the space
 * it keeps after its content once scrolled to its end. That is the end the remote stops at
 * (`holdWhileFits` in ./host sets it): in a clipping parent none, against the stage as far in from
 * the stage's start as the list rests, so a rail at the safe area ends at the safe area.
 */
export function listView(node: ElementNode, o: Orientation): { at: number; end: number; trail: number } {
  const parent = node.parent;
  // The parent's place on the stage, which the list's scrolling never moves, and the list's rest in it.
  const from = parent ? absOf(parent, o) : 0;
  const at = from + restOf(node as ListNode, o);
  if (parent?.clipping) return { at, end: from + ((parent[sizeOf(o)] as number) || 0), trail: 0 };
  const root = (node.lng as { stage?: { root?: { w: number; h: number } } }).stage?.root;
  return { at, end: (o === "vertical" ? root?.h : root?.w) ?? (o === "vertical" ? 1080 : 1920), trail: Math.max(0, at) };
}

/** The list's content length: how far its children reach, or its own laid-out size (with its padding) when longer. */
function contentOf(node: ElementNode, o: Orientation): number {
  let end = 0;
  for (const child of node.children) {
    if (!(child instanceof ElementNode)) continue;
    end = Math.max(end, ((child[axisOf(o)] as number) || 0) + ((child[sizeOf(o)] as number) || 0));
  }
  return Math.max(end, (node[sizeOf(o)] as number) || 0);
}

/**
 * A list's metrics now: the animated position, against where it rests. The viewport is the part
 * that shows from where the list rests: to its clipping parent's end, else to the stage's. Past the
 * viewport, the content takes the space the remote leaves after the last child (`listView`'s
 * `trail`: the list's inset from the stage's start), so the wheel, a drag and the bar stop where the
 * keys stop.
 */
export function scrollMetrics(node: ElementNode, o: Orientation): HostScrollMetrics {
  const list = node as ListNode;
  const position = ((list.lng[axisOf(o)] as number | undefined) ?? (list[axisOf(o)] as number)) || 0;
  const view = listView(list, o);
  const viewport = Math.max(0, view.end - view.at);
  let content = contentOf(list, o);
  if (content > viewport) content += view.trail;
  return { content, viewport, offset: restOf(list, o) - position };
}

// Settings that place a value at once: one object, so the renderer reuses its controller for it.
const AT_ONCE = { duration: 0 };

/**
 * Puts a list at `position` this frame. Not through the node's setter: once the remote has moved the
 * list, @solidtv/solid's navigation leaves its key transition (`transitionUp`, `transitionDown`) on
 * it, and the setter would start that animation again on every frame of a pointer scroll. The
 * zero-length animation also stops a key move still on its way, so the two never pull at the list.
 */
function place(list: ListNode, axis: "x" | "y", position: number): void {
  const lng = list.lng as { animateProp?: (name: string, value: number, settings: object) => unknown } & Record<string, unknown>;
  lng.animateProp?.(axis, position, AT_ONCE);
  lng[axis] = position;
}

/**
 * Moves a list to `offset`, at once. Before its first move, it records what @solidtv/solid's own scrolling
 * records on its first scroll (from the list at rest), so the remote scrolls on from here and can
 * still scroll back to the start.
 */
export function scrollListTo(node: ElementNode, o: Orientation, offset: number): void {
  const list = node as ListNode;
  const axis = axisOf(o);
  const rest = restOf(list, o);
  if (list._initialPosition === undefined) list._initialPosition = rest;
  if (list.offset === undefined) list.offset = rest;
  if (list._screenOffset === undefined) {
    list._screenOffset = absOf(list, o) - ((list.lng[axis] as number) ?? 0);
  }
  const position = rest - offset;
  list._targetPosition = position;
  place(list, axis, position);
}

// One frame loop, running while a list is watched or moving: it moves the lists first (the last
// offset asked for in the frame wins, so a burst of wheel events costs one move), then reads them.
interface Watch {
  node: ElementNode;
  o: Orientation;
  onChange: (m: HostScrollMetrics) => void;
  last?: HostScrollMetrics;
}
interface Motion {
  o: Orientation;
  to: number;
  /** Eased from `from`, starting at the first frame (`start`), or at once. */
  smooth: boolean;
  from: number;
  start?: number;
}
const watches = new Set<Watch>();
const motions = new Map<ElementNode, Motion>();
let stopFrames: (() => void) | undefined;
const changed = (a: HostScrollMetrics | undefined, b: HostScrollMetrics) =>
  !a || Math.abs(a.content - b.content) >= 0.5 || Math.abs(a.viewport - b.viewport) >= 0.5 || Math.abs(a.offset - b.offset) >= 0.5;

function check(w: Watch): void {
  const next = scrollMetrics(w.node, w.o);
  if (!changed(w.last, next)) return;
  w.last = next;
  runWithOwner(null, () => w.onChange(next));
}

function frame(time: number): void {
  for (const [node, m] of motions) {
    // Started a frame ago: the first frame already moves.
    m.start ??= time - 16;
    const value = m.smooth ? smoothScrollAt(m.from, m.to, time - m.start) : m.to;
    scrollListTo(node, m.o, value);
    if (value === m.to) motions.delete(node);
  }
  watches.forEach(check);
  idle();
}
const run = () => void (stopFrames ??= animationFrames(frame));
/** Stops the loop once nothing is watched or moving. */
function idle(): void {
  if (watches.size > 0 || motions.size > 0) return;
  stopFrames?.();
  stopFrames = undefined;
}

function watch(node: unknown, o: Orientation, onChange: (m: HostScrollMetrics) => void): () => void {
  const w: Watch = { node: node as ElementNode, o, onChange };
  watches.add(w);
  check(w);
  run();
  return () => {
    watches.delete(w);
    // A list that goes away stops moving.
    if (![...watches].some((other) => other.node === w.node)) motions.delete(w.node);
    idle();
  };
}

// Lists the pointer scrolled since the last remote key: the key brings their focused item back in view.
const moved = new Set<ElementNode>();

/** Moves a list to `offset` on the next frame: eased with `smooth` (unless motion is reduced), else at once. */
function moveList(node: ElementNode, o: Orientation, offset: number, smooth = false): void {
  // A new target mid-ease eases on from where the list is now.
  motions.set(node, { o, to: offset, smooth: smooth && !prefersReducedMotion(), from: scrollMetrics(node, o).offset });
  moved.add(node);
  run();
}

// Whether the pointer is in use: made outside any component, as it outlives them.
let pointerSignal: ReturnType<typeof createSignal<boolean>> | undefined;
const pointer = () => (pointerSignal ??= runWithOwner(null, () => createSignal(false))!);

interface Bar {
  node: ElementNode;
  o: Orientation;
  input: HostScrollBarInput;
  over: boolean;
}
interface WheelArea {
  node: ElementNode;
  o: Orientation;
  onWheel: (delta: number, smooth: boolean) => boolean;
}
const bars = new Set<Bar>();
const areas = new Set<WheelArea>();

/** Drawn: neither it nor a parent is transparent. */
export function shown(node: ElementNode | undefined): boolean {
  for (let n = node; n; n = n.parent) if (n.alpha === 0 || n.hidden) return false;
  return true;
}

/** Whether a stage point lies in a node's box. */
export const inside = (node: ElementNode, x: number, y: number) => {
  const left = (node.lng.absX as number) || 0;
  const top = (node.lng.absY as number) || 0;
  return x >= left && x <= left + (node.width || 0) && y >= top && y <= top + (node.height || 0);
};

const along = (bar: Bar, x: number, y: number) => (bar.o === "vertical" ? y - absOf(bar.node, "vertical") : x - absOf(bar.node, "horizontal"));

// The pointer's last stage point, for an event that carries none.
let last = [NaN, NaN] as const;

/** The stage point of a mouse or wheel event: page coordinates over the stage's scale, as useMouse reads them. */
function stagePoint(e: MouseEvent): readonly [number, number] {
  const x = e.pageX ?? e.clientX;
  const y = e.pageY ?? e.clientY;
  if (typeof x === "number" && typeof y === "number") last = [x / ratio(), y / ratio()] as const;
  return last;
}

/** Window listeners for bars, the wheel and the input mode, ahead of the pointer's own; returns the cleanup. */
function listen(): () => void {
  if (typeof window === "undefined" || typeof window.addEventListener !== "function") return () => {};
  const [, setPointer] = pointer();
  const usePointerMode = () => runWithOwner(null, () => setPointer(true));
  let press: Bar | undefined;
  let suppressClick = 0;
  // Whether a bar holds the `pointer` cursor: the mouse is over it.
  let pointing = false;
  const point = (target: unknown, on: boolean) => {
    if (on || pointing) holdCursor(target, on ? "pointer" : undefined);
    pointing = on;
  };

  const barAt = (x: number, y: number) => {
    for (const bar of bars) if (shown(bar.node) && inside(bar.node, x, y)) return bar;
    return undefined;
  };
  const call = (fn: () => void) => runWithOwner(null, fn);

  const onMove = (e: MouseEvent) => {
    usePointerMode();
    const [x, y] = stagePoint(e);
    if (press) {
      const p = press;
      call(() => p.input.move(along(p, x, y)));
      e.stopImmediatePropagation();
      return;
    }
    const hit = e.buttons ? undefined : barAt(x, y);
    for (const bar of bars) {
      const over = bar === hit;
      if (bar.over !== over) {
        bar.over = over;
        call(() => bar.input.hover(over));
      }
    }
    // Over a bar, the cursor is `pointer` and hover does not mark what is under it.
    point(e.target, !!hit);
    if (hit) e.stopImmediatePropagation();
  };
  const onDown = (e: MouseEvent) => {
    usePointerMode();
    if (e.button !== undefined && e.button !== 0) return;
    const [x, y] = stagePoint(e);
    const bar = barAt(x, y);
    if (!bar) return;
    const taken = runWithOwner(null, () => bar.input.down(along(bar, x, y))) === true;
    if (!taken) return;
    press = bar;
    e.preventDefault();
    e.stopImmediatePropagation();
  };
  const onUp = (e: MouseEvent) => {
    if (!press) return;
    const p = press;
    press = undefined;
    suppressClick = Date.now() + 1000;
    call(() => p.input.up());
    e.stopImmediatePropagation();
  };
  // The click after a press on a bar is the bar's: nothing under it is pressed.
  const onClick = (e: MouseEvent) => {
    if (Date.now() >= suppressClick) return;
    suppressClick = 0;
    e.stopImmediatePropagation();
  };
  // A gesture (a trackpad swipe and its momentum, a spin of the wheel) stays with the list that took
  // its first event: at that list's end it stops there, and the next gesture goes on to the list around it.
  let gesture: WheelArea | undefined;
  let gestureEnd: ReturnType<typeof setTimeout> | undefined;
  const latch = (area: WheelArea | undefined) => {
    gesture = area;
    clearTimeout(gestureEnd);
    if (area) gestureEnd = setTimeout(() => (gesture = undefined), GESTURE);
  };
  const onWheel = (e: WheelEvent) => {
    usePointerMode();
    if (e.ctrlKey) return; // a pinch: the page's zoom
    const smooth = wheelKind(e) === "notch";
    const delta = (area: WheelArea) => {
      const raw = wheelAlong(e, area.o);
      return raw === 0 ? 0 : wheelPixels(raw, e.deltaMode, scrollMetrics(area.node, area.o).viewport * ratio()) / ratio();
    };
    if (gesture && areas.has(gesture)) {
      const area = gesture;
      latch(area);
      const d = delta(area);
      if (d !== 0) runWithOwner(null, () => area.onWheel(d, smooth));
      e.stopImmediatePropagation();
      return;
    }
    latch(undefined);
    const [x, y] = stagePoint(e);
    // Innermost first: the smallest viewport under the pointer.
    const under = [...areas]
      .filter((a) => a.node.parent && shown(a.node) && inside(a.node.parent, x, y))
      .sort((a, b) => (a.node.parent!.width || 0) * (a.node.parent!.height || 0) - (b.node.parent!.width || 0) * (b.node.parent!.height || 0));
    let along = false;
    for (const area of under) {
      const d = delta(area);
      if (d === 0) continue;
      along = true;
      if (runWithOwner(null, () => area.onWheel(d, smooth)) === true) {
        latch(area);
        e.stopImmediatePropagation();
        return;
      }
    }
    // Over lists that scroll this way but are all at their end: the wheel does nothing (it does not
    // step their focus either).
    if (along) e.stopImmediatePropagation();
  };
  const onKey = (e: KeyboardEvent) => {
    // A real key: the wheel's synthetic arrows keep the pointer mode.
    if (e.isTrusted === false) return;
    runWithOwner(null, () => setPointer(false));
    // The cursor goes back to the page's own (an app hides it in key mode), even when the key stops here.
    clearCursor();
    // Back from the pointer: an arrow or OK first brings the focused item back in view, if the pointer
    // scrolled it away, and does nothing else.
    if (moved.size === 0) return;
    const revealed = revealFocus();
    if (revealed && /^(Arrow|Enter$)/.test(e.key)) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  };
  const onLeave = (e: MouseEvent) => {
    if (e.relatedTarget) return;
    pointing = false;
    for (const bar of bars) {
      if (!bar.over) continue;
      bar.over = false;
      call(() => bar.input.hover(false));
    }
  };

  const capture = { capture: true };
  const listeners: [string, EventListener, AddEventListenerOptions][] = [
    ["mousemove", onMove as EventListener, { capture: true, passive: true }],
    ["mousedown", onDown as EventListener, capture],
    ["mouseup", onUp as EventListener, capture],
    ["click", onClick as EventListener, capture],
    ["wheel", onWheel as EventListener, { capture: true, passive: true }],
    ["keydown", onKey as EventListener, capture],
    ["mouseout", onLeave as EventListener, capture],
  ];
  for (const [type, fn, options] of listeners) window.addEventListener(type, fn, options);
  return () => {
    for (const [type, fn, options] of listeners) window.removeEventListener(type, fn, options);
    if (press) call(() => press?.input.up());
    press = undefined;
    latch(undefined);
  };
}

/**
 * Brings the focused node into view in each list the pointer scrolled that holds it, eased, and
 * forgets those lists. Returns whether any list had to move. The extension calls it on the first
 * remote key after the pointer scrolled.
 */
export function revealFocus(): boolean {
  let revealed = false;
  let child = activeElement() as ElementNode | undefined;
  for (let list = child?.parent; child && list; child = list, list = list.parent) {
    if (!moved.has(list)) continue;
    const o: Orientation = list.flexDirection === "column" ? "vertical" : "horizontal";
    const start = (child[axisOf(o)] as number) || 0;
    const next = revealScroll(scrollMetrics(list, o), start, (child[sizeOf(o)] as number) || 0, (list.gap as number) || 0);
    if (next === null) continue;
    moveList(list, o, next, true);
    revealed = true;
  }
  moved.clear();
  return revealed;
}

const hostScroll: HostScroll = {
  watch,
  scrollTo: (node, o, offset, smooth) => moveList(node as ElementNode, o, offset, smooth),
  wheel(node, o, onWheel) {
    const area: WheelArea = { node: node as ElementNode, o, onWheel };
    areas.add(area);
    return () => void areas.delete(area);
  },
  bar(node, o, input) {
    const bar: Bar = { node: node as ElementNode, o, input, over: false };
    bars.add(bar);
    return () => void bars.delete(bar);
  },
  pointerActive: () => pointer()[0](),
};

/**
 * Adds `scroll`: scroll bars read and move Rows and Columns, and, while `usePointer` is on, get the
 * mouse and the wheel ahead of it (so hovering or pressing a bar does not move focus, and the wheel
 * over a list with a bar scrolls it instead of stepping its focus).
 */
export const scroll: HostAdapterExtension = (adapter) => ({
  ...adapter,
  scroll: hostScroll,
  usePointer(options: PointerOptions) {
    const enabled = options.enabled ?? true;
    if (typeof enabled !== "function") {
      if (enabled) onCleanup(listen());
    } else {
      const owner = getOwner();
      createEffect(enabled, (on) => (on ? runWithOwner(owner, listen) : undefined));
    }
    // After ours: the pointer's own listeners hear what the bars leave.
    adapter.usePointer(options);
  },
});
