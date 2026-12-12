import { alphanumericGridLayout as grid } from "@tvui-kit/core/keyboard-layouts";
import { withKeyIcons } from "../icons";

/**
 * The alphanumeric grid of `@tvui-kit/core/keyboard-layouts`, drawing its Shift, Space and Delete
 * icons itself: no `keyIcon` needed.
 */
export const alphanumericGridLayout = withKeyIcons(grid);
