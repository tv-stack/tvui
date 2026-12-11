// The styled right-click menu of an Input: `extensions={[contextMenu()]}`, from
// `@tvui-kit/component/input/context-menu`. The base's menu, in the theme's look.
import { contextMenu as baseContextMenu, type ContextMenuOptions } from "@tvui-kit/base/input/context-menu";
import type { TextFieldExtension } from "@tvui-kit/base";
import { useTheme } from "../../theme";
import { editMenuLook } from "../edit-menu";

export {
  EditMenu,
  type ContextMenuOptions,
  type EditMenuContext,
  type EditMenuItem,
  type EditMenuLook,
  type EditMenuProps,
} from "@tvui-kit/base/input/context-menu";

/** The right-click menu (see the base's `contextMenu`), drawn in the theme. `look` overrides parts of it. */
export function contextMenu(options: ContextMenuOptions = {}): TextFieldExtension {
  return (field, props, place, view) => baseContextMenu({ ...options, look: { ...editMenuLook(useTheme()), ...options.look } })(field, props, place, view);
}
