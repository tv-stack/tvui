import * as stylex from "@stylexjs/stylex";
import { breakpoints, colors, layout } from "./tokens.stylex";

// The page frame: the sticky top bar, the docs grid with its sidebar and table of contents, the
// footer.
export const chrome = stylex.create({
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    height: layout.navHeight,
    backgroundColor: colors.canvas,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: colors.border,
  },
  footer: { borderTopWidth: 1, borderTopStyle: "solid", borderTopColor: colors.border },
  footerInner: {
    maxWidth: layout.maxWidth,
    marginInline: "auto",
    paddingBlock: "2rem",
    paddingInline: layout.gutter,
    display: "flex",
    justifyContent: "space-between",
    color: colors.mutedForeground,
    fontSize: 13,
  },
});

export const docs = stylex.create({
  grid: {
    maxWidth: layout.maxWidth,
    marginInline: "auto",
    paddingBlock: 0,
    paddingInline: layout.gutter,
    display: "grid",
    gridTemplateColumns: {
      default: `${layout.sidebarWidth} minmax(0, 1fr) ${layout.tocWidth}`,
      [breakpoints.tablet]: `${layout.sidebarWidth} minmax(0, 1fr)`,
      [breakpoints.mobile]: "minmax(0, 1fr)",
    },
    gap: { default: "2.5rem", [breakpoints.mobile]: 0 },
  },
  // The sidebar and the table of contents: sticky columns that scroll on their own.
  column: {
    position: "sticky",
    top: layout.navHeight,
    alignSelf: "start",
    maxHeight: `calc(100vh - ${layout.navHeight})`,
    overflowY: "auto",
    paddingBlock: "2rem",
    paddingInline: 0,
    scrollbarWidth: "thin",
  },
  // On a phone the sidebar sits above the page.
  sidebar: {
    position: { default: null, [breakpoints.mobile]: "static" },
    maxHeight: { default: null, [breakpoints.mobile]: "none" },
    paddingBottom: { default: null, [breakpoints.mobile]: "1.5rem" },
    borderBottomWidth: { default: null, [breakpoints.mobile]: 1 },
    borderBottomStyle: { default: null, [breakpoints.mobile]: "solid" },
    borderBottomColor: { default: null, [breakpoints.mobile]: colors.border },
  },
  toc: { display: { default: null, [breakpoints.tablet]: "none" } },
  columnLabel: { marginBottom: "0.625rem" },
  main: { paddingTop: "2.5rem", paddingBottom: "4rem", paddingInline: 0, minWidth: 0 },
});
