import * as stylex from "@stylexjs/stylex";
import { breakpoints, colors } from "./tokens.stylex";

// An app's intro page (/apps/ott): the home page's bands, with screenshots and lists of its own.
export const apps = stylex.create({
  // The hero's screenshot, framed like the home page's terminal panel.
  heroShot: { display: "block", width: "100%", height: "auto", borderWidth: 1, borderStyle: "solid", borderColor: colors.frame },
  shots: {
    display: "grid",
    gridTemplateColumns: { default: "repeat(2, minmax(0, 1fr))", [breakpoints.mobile]: "minmax(0, 1fr)" },
    gap: "1.5rem",
  },
  shot: { margin: 0 },
  shotImage: { display: "block", width: "100%", height: "auto", borderWidth: 1, borderStyle: "solid", borderColor: colors.border },
  caption: { marginTop: "0.6rem", color: colors.subtle, fontSize: "0.95rem" },
  blocks: { display: "flex", flexWrap: "wrap", gap: "0.5rem", listStyle: "none", margin: 0, padding: 0 },
  block: {
    display: "inline-block",
    padding: "0.35rem 0.7rem",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: { default: colors.border, ":hover": colors.frame },
    color: colors.foreground,
    fontSize: 14,
    textDecoration: "none",
  },
  cardTitle: { margin: 0, fontSize: "1.05rem", fontWeight: 600 },
  list: { margin: 0, paddingInlineStart: "1.2rem", color: colors.subtle, lineHeight: 1.7 },
  note: { color: colors.mutedForeground, fontSize: "0.9rem", margin: "1.5rem 0 0" },
});
