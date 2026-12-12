import { For, createEffect, type Element } from "solid-js";
import { sweepBand, wrapLines, type Color } from "@tvui-kit/core";
import { Box, Text, useAnnounce, useMeasureText, type TextProps } from "../host";
import { createLoop, useReducedMotion } from "../motion";

export interface ShimmerProps extends Pick<TextProps, "fontFamily" | "fontSize" | "lineHeight" | "color" | "maxLines"> {
  /** The text. Keep it meaningful ("Generating subtitles…"): it is what stays when motion stops. */
  children: string;
  x?: number;
  y?: number;
  /** Wraps the text at this width. Default: the text's own width, on one line. */
  width?: number;
  alpha?: number;
  /** Color of the band that sweeps across the text. Default `#ffffffff`. */
  highlightColor?: Color;
  /** One sweep, in milliseconds. Default 2000. */
  period?: number;
  /** Half the band's width, as a share of the text's width (0.05 to 1). Default 0.3. */
  spread?: number;
  /** Half the band's width in pixels; wins over `spread`, so labels of different lengths share one band. */
  spreadPx?: number;
  /** Sweeps from right to left. */
  reverse?: boolean;
  /** Sweeps once, then the text stays still. */
  once?: boolean;
  /** `false` (or the platform's reduced motion) leaves plain text. Default `true`. */
  animated?: boolean;
  /** Speaks the text when it appears. Default `false`. */
  speak?: boolean;
}

/** The band's layers, outside in: each a clipped copy of the text in the highlight color, more opaque towards the middle. */
const LAYERS = [
  { inset: 0, alpha: 0.35 },
  { inset: 0.2, alpha: 0.5 },
  { inset: 0.38, alpha: 0.8 },
] as const;

/**
 * Unstyled loading text with a highlight that sweeps across it: "Thinking…", "Generating subtitles…".
 * It shows activity, not progress, and takes no focus. The text stays readable throughout, and stays
 * as plain text while motion is reduced.
 */
export function Shimmer(props: ShimmerProps): Element {
  const say = useAnnounce();
  const measure = useMeasureText();
  const reduced = useReducedMotion();
  const font = () => ({ fontFamily: props.fontFamily, fontSize: props.fontSize });
  const on = () => props.animated !== false && !reduced();
  const phase = createLoop(() => ({ period: props.period ?? 2000, running: on(), once: props.once }));
  const lines = () => {
    const all = wrapLines(props.children, (t) => measure(t, font()), props.width).length;
    return props.maxLines ? Math.min(props.maxLines, all) : all;
  };
  const width = () => props.width ?? Math.ceil(measure(props.children, font()));
  const height = () => lines() * (props.lineHeight ?? Math.round((props.fontSize ?? 30) * 1.3));
  const half = () => props.spreadPx ?? width() * Math.max(0.05, Math.min(1, props.spread ?? 0.3));
  const band = () => sweepBand(phase(), width(), half(), props.reverse);
  createEffect(
    () => (props.speak ? props.children : undefined),
    (text) => {
      if (text) say(text);
    },
  );
  const copy = (color: () => Color | undefined, x: () => number) => (
    <Text
      fontFamily={props.fontFamily}
      fontSize={props.fontSize}
      lineHeight={props.lineHeight}
      width={props.width}
      maxLines={props.maxLines}
      x={x()}
      y={0}
      color={color()}
    >
      {props.children}
    </Text>
  );
  return (
    <Box x={props.x} y={props.y} alpha={props.alpha} width={width()} height={height()}>
      {copy(
        () => props.color,
        () => 0,
      )}
      {on() ? (
        <For each={LAYERS}>
          {(layer) => {
            const x = () => band().x + band().width * layer.inset;
            return (
              <Box x={x()} y={0} width={band().width * (1 - 2 * layer.inset)} height={height()} alpha={layer.alpha} clip>
                {copy(
                  () => props.highlightColor ?? "#ffffffff",
                  () => -x(),
                )}
              </Box>
            );
          }}
        </For>
      ) : null}
    </Box>
  );
}
