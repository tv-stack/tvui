import { Show, merge, omit } from "solid-js";
import { Box, Image as BaseImage, Text, useMeasureText, type ImageProps as BaseImageProps } from "@tvui-kit/base";
import { image as imageIcon } from "@tvui-kit/core/icons";
import { Icon } from "../icon";
import { useTheme } from "../theme";

export type { ImageFit, ImageSize, ImageStatus } from "@tvui-kit/base";

export interface ImageProps extends BaseImageProps {
  /** Draws the default fallback (an image icon, and `alt`) when there is no picture. Default `true`. */
  showFallback?: boolean;
}

/**
 * An image with the theme's look: `colors.muted` behind it while it loads, `radius.md` corners, a
 * fade-in with the theme's motion, and an image icon with its `alt` text when it cannot load.
 */
export function Image(props: ImageProps) {
  const theme = useTheme();
  const width = () => props.width ?? props.style?.width ?? 0;
  const iconSize = () => Math.max(24, Math.min(64, Math.round(width() / 6)));
  const measure = useMeasureText();
  // A short alt is one centered line; a long one wraps inside the box.
  const altWidth = () => {
    const room = width() - 2 * theme.spacing.sm;
    const font = { fontFamily: theme.typography.fontFamily, fontSize: theme.typography.sm.fontSize };
    return measure(props.alt ?? "", font) <= room ? undefined : room;
  };
  const fallback = () => (
    <Box width={width()} height={props.height ?? (props.aspectRatio ? Math.round(width() / props.aspectRatio) : undefined)} direction="column" justify="center" align="center" gap={theme.spacing.xs}>
      <Icon icon={imageIcon} size={iconSize()} tone="muted" />
      <Show when={props.alt && width() >= 200}>
        <Text fontFamily={theme.typography.fontFamily} fontSize={theme.typography.sm.fontSize} color={theme.colors.mutedForeground} width={altWidth()} maxLines={2}>
          {props.alt}
        </Text>
      </Show>
    </Box>
  );
  const rest = omit(props, "showFallback");
  return (
    <BaseImage
      {...merge(
        {
          color: theme.colors.muted,
          radius: theme.radius.md,
          fadeIn: { duration: theme.motion.duration, easing: theme.motion.easing },
        },
        rest,
      )}
      fallback={props.fallback ?? (props.showFallback === false ? undefined : fallback())}
    />
  );
}
