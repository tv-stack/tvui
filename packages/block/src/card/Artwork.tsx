import { Show, createSignal, untrack } from "solid-js";
import { Box, Text, useTheme, type BoxStyleSheet, type Color } from "@tvui-kit/component";
import { imageProps, textOf } from "../shared/style";

export interface ArtworkProps {
  /** Image URL. Drawn over the placeholder where the adapter draws images. */
  src?: string;
  width: number;
  height: number;
  /** Corner radius. Default `radius.md`. Read once: 0 draws square corners with no shader at all, the cheapest a full-screen backdrop can be. */
  radius?: number;
  /** Shown on the placeholder when there is no image. */
  title?: string;
  /** Placeholder fill. Default `colors.muted`. */
  color?: Color;
}

/**
 * A picture with a placeholder: a filled, rounded box under the image, seen while it loads (or
 * showing `title` when there is no image). Once the image shows, the placeholder turns transparent;
 * with `radius` 0 (a backdrop) the renderer then draws one quad, the image, and no rounded shader.
 * Used by every card; useful on its own for backdrops.
 */
export function Artwork(props: ArtworkProps) {
  const theme = useTheme();
  const radius = untrack(() => props.radius ?? theme.radius.md);
  const round = radius > 0 ? { radius } : {};
  const [shown, setShown] = createSignal<string | undefined>(undefined, { ownedWrite: true });
  const covered = () => !!props.src && shown() === props.src;
  return (
    <Box width={props.width} height={props.height} {...round} color={covered() ? "#00000000" : (props.color ?? theme.colors.muted)} clip>
      <Title {...props} />
      <Image {...props} round={round} onShown={setShown} />
    </Box>
  );
}

/**
 * A card's artwork: the placeholder and the image side by side in the card, which forwards them its
 * states, so each draws the card's ring and hover border from `frame`. The placeholder shows while the
 * image loads (or when there is none) and is let go once it shows, so a card with its image costs
 * the renderer one quad. Internal to the blocks.
 */
export function CardArtwork(props: ArtworkProps & { frame: BoxStyleSheet }) {
  const theme = useTheme();
  const radius = untrack(() => props.radius ?? theme.radius.md);
  const round = radius > 0 ? { radius } : {};
  const [shown, setShown] = createSignal<string | undefined>(undefined, { ownedWrite: true });
  const covered = () => !!props.src && shown() === props.src;
  // Set once: a style sheet is not set again.
  const frame = untrack(() => props.frame);
  return (
    <>
      <Show when={!covered()}>
        <Box width={props.width} height={props.height} {...round} color={props.color ?? theme.colors.muted} style={frame}>
          <Title {...props} />
        </Box>
      </Show>
      <Image {...props} round={round} style={frame} onShown={setShown} />
    </>
  );
}

/** The title on the placeholder, where there is no image. */
function Title(props: ArtworkProps) {
  const theme = useTheme();
  const pad = theme.spacing.sm;
  const text = textOf(theme, "sm", theme.colors.mutedForeground);
  // The renderer may draw text above images, so the title shows only where there is no image.
  return (
    <Show when={props.title && !props.src}>
      <Text {...text} x={pad} y={pad} width={props.width - 2 * pad} maxLines={3}>
        {props.title}
      </Text>
    </Show>
  );
}

/** The image over the placeholder; `onShown` hears which `src` shows. */
function Image(props: ArtworkProps & { round: object; style?: BoxStyleSheet; onShown: (src: string | undefined) => void }) {
  return (
    <Show when={props.src}>
      <Box width={props.width} height={props.height} {...props.round} color="#ffffffff" style={props.style} {...imageProps(() => props.src, props.onShown)} />
    </Show>
  );
}
