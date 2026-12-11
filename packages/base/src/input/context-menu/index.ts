// The right-click menu of a text field: Cut, Copy, Paste and Select All (those that apply), and items
// of the app's own before them. Opt-in: `extensions={[contextMenu()]}` on an Input, from
// `@tvui-kit/base/input/context-menu`. Needs an adapter with `Overlay`, `bounds` and right clicks
// (`overlay` and `rightClick` from `@tvui-kit/adapter-solidtv`).
import { contextSelection } from "@tvui-kit/core/edit-commands";
import type { TextFieldExtension } from "../createTextField";
import { createEditMenu, type EditMenuContext, type EditMenuOptions } from "../edit-menu";

export { EditMenu, type EditMenuContext, type EditMenuItem, type EditMenuLook, type EditMenuOptions, type EditMenuProps } from "../edit-menu";

export interface ContextMenuOptions extends EditMenuOptions {
  /**
   * Called when the menu would open, with what it would show and where (on the stage). Return
   * `true` to show a menu of your own instead (from `context.commands` and `context.run`): the kit's
   * then stays closed.
   */
  onOpen?: (context: EditMenuContext & { x: number; y: number }) => boolean | void;
}

/**
 * The right-click menu. A right click outside the selection moves the caret there first; inside it
 * keeps the selection, and `context.index` says which character it was on. The menu takes the
 * remote's focus; Escape, Back or a press elsewhere close it. The ContextMenu key and Shift+F10 open
 * it at the caret.
 */
export function contextMenu(options: ContextMenuOptions = {}): TextFieldExtension {
  return (field, props, place) => {
    const menu = createEditMenu(field, props, place, options);
    const openAt = (x: number, y: number, index: number, inSelection: boolean) => {
      if (options.onOpen?.({ ...menu.context(), index, inSelection, ...(menu.toStage(x, y) ?? { x, y }) }) === true) return true;
      return menu.open(x, y, "below", index, inSelection);
    };
    const previous = field.focusable.onContextMenu;
    field.focusable.onContextMenu = (at) => {
      if (!menu.enabled() || props.disabled) return previous?.(at);
      // In the text area's coordinates.
      const o = place.origin?.() ?? { x: 0, y: 0 };
      const event = { ...at, x: at.x - o.x, y: at.y - o.y };
      const index = field.indexAt(event.x, event.y);
      const { selection, inSelection } = contextSelection(field.selection(), index);
      if (field.editing()) field.select(selection);
      else field.startEditing(selection);
      return openAt(event.x, event.y, index, inSelection);
    };
    const keyDown = field.onKeyDown;
    field.onKeyDown = (event) => {
      if (!field.editing() || !menu.enabled() || !(event.key === "ContextMenu" || (event.key === "F10" && event.shift))) return keyDown(event);
      const c = field.caret();
      const s = field.selection();
      openAt(c.x, c.y + c.height, s.focus, s.anchor !== s.focus);
      return true;
    };
    menu.draw("vertical", true);
  };
}
