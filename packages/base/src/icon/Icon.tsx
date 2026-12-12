import { createSignal, omit, onCleanup, untrack } from "solid-js";
import { iconSvg, svgDataUrl, type Color, type IconData } from "@tvui-kit/core";
import { Box, HostImage, useHasImages, type BoxProps, type OmitProps } from "../host";

export type { IconData } from "@tvui-kit/core";

export interface IconProps extends OmitProps<BoxProps, "children" | "color"> {
  /** A vector icon, such as one from `@tvui-kit/core/icons`. */
  icon?: IconData;
  /** A complete SVG document of your own, drawn as it is (its colors kept unless `color` tints it). */
  svg?: string;
  /** An image address (a PNG, an SVG file): a brand logo, an icon from a server. */
  src?: string;
  /** Width and height, in pixels. Default 24. */
  size?: number;
  /** The icon's color. Default white; an `svg` or `src` keeps its own colors unless set. */
  color?: Color;
  /** Fills the icon's shapes too: a solid star or heart. Only for `icon`. */
  fill?: boolean;
  /** Stroke width in the icon's own units (24 across). Default 2. Only for `icon`. */
  strokeWidth?: number;
  /** Turns continuously, one turn per this many milliseconds (`true`: 1000): a loading indicator. Read once. */
  spin?: boolean | number;
  /** What the icon means, for the app's own label. An Icon is not focusable and is not announced. */
  label?: string;
}

const TURN = Math.PI * 2;

/**
 * A single-color vector icon (or an SVG or image of your own) drawn at `size`, in `color`. It is
 * drawn as an image and tinted, so a color change costs no new image. Draws an empty box of its
 * size when the adapter has no images.
 */
export function Icon(props: IconProps) {
  const images = useHasImages();
  const size = () => props.size ?? 24;
  const source = () => {
    if (props.icon) return svgDataUrl(iconSvg(props.icon, { fill: props.fill, strokeWidth: props.strokeWidth }));
    if (props.svg) return svgDataUrl(props.svg);
    return props.src;
  };
  const isSvg = () => !!(props.icon || props.svg);
  const [turns, setTurns] = createSignal(0);
  const period = () => (props.spin === true ? 1000 : typeof props.spin === "number" ? props.spin : 0);
  // Read once. A turn per period, each one a linear transition: the rotation only grows.
  const ms = untrack(period);
  if (ms) {
    let timer: ReturnType<typeof setInterval> | undefined;
    // After the first frame, so the first turn animates from 0.
    const first = setTimeout(() => {
      setTurns(1);
      timer = setInterval(() => setTurns((t) => t + 1), ms);
    }, 0);
    onCleanup(() => {
      clearTimeout(first);
      clearInterval(timer);
    });
  }
  const rest = omit(props, "icon", "svg", "src", "size", "color", "fill", "strokeWidth", "spin", "label", "rotation", "transition");
  const rotation = () => (ms ? turns() * TURN : props.rotation);
  const transition = () => (ms ? { ...props.transition, rotation: { duration: ms, easing: "linear" as const } } : props.transition);
  if (!images) return <Box {...rest} width={size()} height={size()} />;
  return (
    <HostImage
      {...rest}
      src={source()}
      svg={isSvg()}
      fit="contain"
      width={size()}
      height={size()}
      color={props.color ?? "#ffffffff"}
      rotation={rotation()}
      transition={transition()}
    />
  );
}
