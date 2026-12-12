// Icons on keyboard keys, opt-in: import { keyIcon } from "@tvui-kit/base/keyboard/icons". An app
// that imports neither this nor a layout made with withKeyIcons ships no icon code.
import { Icon } from "../../icon";
import type { KeyboardLayout } from "@tvui-kit/core";
import type { KeyboardLayoutWithIcons, KeyIconRenderer } from "../Keyboard";

/** Draws a key's icon with the Icon component, in the key's text color. Pass it as `keyIcon`. */
export const keyIcon: KeyIconRenderer = (icon, state) => <Icon icon={icon} size={state.size} color={state.color} label={state.label} />;

/** `layout`, drawing its keys' icons with {@link keyIcon} wherever it is used. */
export function withKeyIcons(layout: KeyboardLayout): KeyboardLayoutWithIcons {
  return { ...layout, keyIcon };
}
