// Shared bits of the overlay previews: the panel look the unstyled examples add, a plain button and
// text, in the colors of the frame's theme.
import { usePalette, type Palette } from "./look";

export function useOverlayKit(p: Palette = usePalette()) {
  return {
    panel: {
      color: p.panel,
      radius: 16,
      padding: 40,
      direction: "column",
      gap: 24,
    } as const,
    heading: { fontSize: 36, lineHeight: 44, color: p.text } as const,
    body: { fontSize: 28, lineHeight: 36, color: p.subtle } as const,
    label: { fontSize: 30, color: p.text } as const,
  };
}
