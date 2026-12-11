import * as stylex from "@stylexjs/stylex";
import { colors, fonts } from "./tokens.stylex";

// Styles of the parts that only client scripts create: the code block frame and copy button
// (components/ui/code-blocks.tsx) and the live preview's frame and bar (components/preview.tsx).
// StyleX keeps the CSS of modules the server build compiles, so layouts/Base.astro imports this
// module too; the browser bundle gets the same class names.

export const codeBlock = stylex.create({
  // The frame around a highlighted block; the block keeps its own margin (styles/prose.ts).
  frame: { position: "relative" },
  copy: {
    position: "absolute",
    top: "0.5rem",
    right: "0.5rem",
    width: "1.75rem",
    height: "1.75rem",
    borderColor: colors.border,
    backgroundColor: colors.background,
    // Shown while the block is hovered, the button has keyboard focus, or it has just copied.
    opacity: { default: 0, [stylex.when.ancestor(":hover")]: 1, ":focus-visible": 1 },
    transition: "opacity 0.15s",
  },
  copied: { opacity: 1 },
});

// The <tv-preview> element itself is styled where it is rendered (styles/prose.ts).
export const preview = stylex.create({
  frame: { display: "block", width: "100%", aspectRatio: "16 / 9", borderWidth: 0, backgroundColor: "#0a0a0a" },
  bar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    // On a narrow screen the theme switch goes under the hint.
    flexWrap: "wrap",
    gap: "0.75rem",
    padding: "0.5rem 0.5rem 0.5rem 0.75rem",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
  },
  hint: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    color: colors.mutedForeground,
    fontSize: 13,
    lineHeight: 1.4,
  },
  item: { height: "1.5rem", fontFamily: fonts.mono, fontSize: 12, fontWeight: 400, lineHeight: "normal" },
});
