import * as stylex from "@stylexjs/stylex";
import { colors, fonts } from "../../styles/tokens.stylex";

// Shared looks for ui-sdk Buttons (their base look is @ui-sdk/core/web.css, in a lower layer).
export const buttons = stylex.create({
  /** An icon-only Button: a square outlined in the foreground, as on ui-sdk.dev. */
  icon: {
    width: "2rem",
    padding: 0,
    borderColor: colors.foreground,
    backgroundColor: { default: "transparent", ":hover": colors.muted },
  },
  /** The wrapper of a Lucide icon inside a control. */
  glyph: { display: "inline-flex" },
  tooltip: { fontFamily: fonts.sans, fontSize: 12, padding: "4px 8px" },
});
