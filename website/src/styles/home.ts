import * as stylex from "@stylexjs/stylex";
import { breakpoints, colors, fonts, layout } from "./tokens.stylex";

// The home page (and the 404 page): full-bleed bands split by hairlines, content in one shared
// container.
export const home = stylex.create({
  band: { borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: colors.border },
  firstBand: { borderTopWidth: 0 },
  inner: {
    maxWidth: layout.maxWidth,
    marginInline: "auto",
    paddingBlock: layout.sectionGap,
    paddingInline: layout.gutter,
  },
  // A blueprint grid behind the hero, on its own layer so the fade-out mask leaves the content alone.
  hero: {
    position: "relative",
    "::before": {
      content: '""',
      position: "absolute",
      inset: 0,
      zIndex: -1,
      backgroundImage:
        "linear-gradient(var(--ui-border) 1px, transparent 1px), linear-gradient(90deg, var(--ui-border) 1px, transparent 1px)",
      backgroundSize: "32px 32px",
      maskImage: "radial-gradient(ellipse at 50% 30%, #000 40%, transparent 80%)",
    },
  },
  heroGrid: {
    display: "grid",
    gridTemplateColumns: { default: "minmax(0, 1fr) minmax(0, 1fr)", [breakpoints.mobile]: "minmax(0, 1fr)" },
    gap: "3rem",
    alignItems: "center",
  },
  display: {
    fontSize: "clamp(2.4rem, 4.6vw, 4rem)",
    fontWeight: 500,
    letterSpacing: "-0.045em",
    lineHeight: 1.02,
    margin: "1.25rem 0",
  },
  sectionTitle: {
    fontSize: "clamp(1.8rem, 3.2vw, 2.6rem)",
    fontWeight: 500,
    letterSpacing: "-0.04em",
    lineHeight: 1.1,
    margin: "0.75rem 0 1.5rem",
  },
  lead: { color: colors.subtle, fontSize: "1.08rem", maxWidth: "36rem", margin: "0 0 1.5rem" },
  actions: { display: "flex", gap: "0.75rem", flexWrap: "wrap" },
  // The install command, in a terminal-like panel.
  window: { borderWidth: 1, borderStyle: "solid", borderColor: colors.frame, backgroundColor: colors.background },
  windowBar: {
    display: "flex",
    alignItems: "center",
    height: "2.25rem",
    padding: "0 0.75rem",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: colors.border,
  },
  windowTitle: {
    fontFamily: fonts.mono,
    fontSize: 11,
    fontWeight: 400,
    lineHeight: "normal",
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: colors.mutedForeground,
  },
  windowPre: { margin: 0, borderWidth: 0, padding: "1.25rem", fontSize: "0.85rem" },
  cards: {
    display: "grid",
    gridTemplateColumns: { default: "repeat(2, minmax(0, 1fr))", [breakpoints.mobile]: "minmax(0, 1fr)" },
    gap: "1rem",
  },
  card: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
    padding: "1.25rem",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    backgroundColor: colors.background,
    textDecoration: "none",
  },
  cardLink: { borderColor: { default: colors.border, ":hover": colors.frame } },
  cardCode: { alignSelf: "flex-start", padding: 0, backgroundColor: "transparent", color: colors.foreground, fontSize: 13 },
  cardText: { margin: 0, color: colors.subtle },
  cardList: { listStyle: "none", margin: 0, padding: 0 },
  cardItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "0.4rem 0",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
  },
  cardItemLink: { textDecorationLine: { default: "none", ":hover": "underline" } },
});
