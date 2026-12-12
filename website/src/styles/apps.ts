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
  // The /apps gallery: a card per app.
  gallery: {
    display: "grid",
    gridTemplateColumns: { default: "repeat(2, minmax(0, 1fr))", [breakpoints.mobile]: "minmax(0, 1fr)" },
    gap: "1.5rem",
  },
  appCard: {
    display: "flex",
    flexDirection: "column",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  appImage: { display: "block", width: "100%", height: "auto", borderBottomWidth: 1, borderBottomStyle: "solid", borderBottomColor: colors.border },
  appBody: { display: "flex", flexDirection: "column", gap: "0.85rem", padding: "1.25rem" },
  appName: { margin: 0, fontSize: "1.35rem", fontWeight: 500, letterSpacing: "-0.02em" },
  appNameLink: { color: colors.foreground, textDecorationLine: { default: "none", ":hover": "underline" } },
  appText: { margin: 0, color: colors.subtle },
  tags: { display: "flex", flexWrap: "wrap", gap: "0.4rem", listStyle: "none", margin: 0, padding: 0 },
  tag: {
    padding: "0.15rem 0.5rem",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    color: colors.mutedForeground,
    fontSize: 12,
  },
  appActions: { display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "0.25rem" },
  // "Apps / OTT demo" above an app's intro page.
  crumbs: { display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "1rem", fontSize: 14, color: colors.mutedForeground },
  crumbLink: { color: colors.subtle, textDecorationLine: { default: "none", ":hover": "underline" } },
  note: { color: colors.mutedForeground, fontSize: "0.9rem", margin: "1.5rem 0 0" },
});
