import { Show } from "solid-js";
import { Box, Text, useTheme, type Color } from "@tvui-kit/component";
import { imageProps, textOf } from "../shared/style";

export interface ArtworkProps {
  /** Image URL. Drawn over the placeholder where the adapter draws images. */
  src?: string;
  width: number;
  height: number;
  /** Corner radius. Default `radius.md`. */
  radius?: number;
  /** Shown on the placeholder when there is no image. */
  title?: string;
  /** Placeholder fill. Default `colors.muted`. */
  color?: Color;
}

/**
 * A picture with a placeholder: a filled, rounded box under the image (seen while it loads), or
 * showing `title` when there is no image. Used by every card; useful on its own for backdrops.
 */
export function Artwork(props: ArtworkProps) {
  const theme = useTheme();
  const pad = theme.spacing.sm;
  const text = textOf(theme, "sm", theme.colors.mutedForeground);
  return (
    <Box width={props.width} height={props.height} radius={props.radius ?? theme.radius.md} color={props.color ?? theme.colors.muted} clip>
      {/* The renderer may draw text above images, so the title shows only where there is no image. */}
      <Show when={props.title && !props.src}>
        <Text {...text} x={pad} y={pad} width={props.width - 2 * pad} maxLines={3}>
          {props.title}
        </Text>
      </Show>
      <Show when={props.src}>
        <Box width={props.width} height={props.height} radius={props.radius ?? theme.radius.md} color="#ffffffff" {...imageProps(() => props.src)} />
      </Show>
    </Box>
  );
}
