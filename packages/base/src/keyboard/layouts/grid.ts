import { alphanumericGridLayout as grid } from "@tv-ui/core/keyboard-layouts";
import { withKeyIcons } from "../icons";

/**
 * The alphanumeric grid of `@tv-ui/core/keyboard-layouts`, drawing its Shift, Space and Delete
 * icons itself: no `keyIcon` needed.
 */
export const alphanumericGridLayout = withKeyIcons(grid);
