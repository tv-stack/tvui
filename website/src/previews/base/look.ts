// The docs' base examples are unstyled; previews add this one look so items and focus are visible.
// Every key a state sets has a base value, so leaving the state restores it.
import type { BoxStyleSheet } from "@tvui-kit/base";

export const look = {
  color: "#262626ff",
  border: { width: 0, color: "#3b82f6ff" },
  alpha: 1,
  radius: 12,
  direction: "row",
  justify: "center",
  align: "center",
  $focus: { border: { width: 4, color: "#3b82f6ff" } },
  $disabled: { alpha: 0.4 },
} satisfies BoxStyleSheet;
