// The styled touch selection menu of an Input: `extensions={[touchMenu()]}`, from
// `@tv-ui/component/input/touch-menu`. The base's menu, in the theme's look.
import { touchMenu as baseTouchMenu, type TouchMenuOptions } from "@tv-ui/base/input/touch-menu";
import type { TextFieldExtension } from "@tv-ui/base";
import { useTheme } from "../../theme";
import { editMenuLook } from "../edit-menu";

export {
  EditMenu,
  type TouchMenuOptions,
  type EditMenuContext,
  type EditMenuItem,
  type EditMenuLook,
  type EditMenuProps,
} from "@tv-ui/base/input/touch-menu";

/** The touch selection menu (see the base's `touchMenu`), drawn in the theme. `look` overrides parts of it. */
export function touchMenu(options: TouchMenuOptions = {}): TextFieldExtension {
  return (field, props, place, view) => baseTouchMenu({ ...options, look: { ...editMenuLook(useTheme()), ...options.look } })(field, props, place, view);
}
