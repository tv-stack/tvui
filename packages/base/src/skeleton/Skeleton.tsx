import { For, createSignal, omit, untrack, type Element } from "solid-js";
import { pulse, sweepBand, type Color } from "@tvui-kit/core";
import { Box, Focusable, type FocusableProps, type HostLayout } from "../host";
import { createLoop, useReducedMotion } from "../motion";

/** Insets of the shimmer band's strips, as a share of its width. */
const STRIPS = [0, 0.1, 0.2, 0.3, 0.4];

export type SkeletonAnimation = "pulse" | "shimmer" | "none";

export interface SkeletonProps extends FocusableProps {
  /**
   * `pulse`: the block breathes (its opacity falls to half and back). `shimmer`: a lighter band
   * sweeps across it. `none`: still. Default `pulse`. While motion is reduced, `shimmer` pulses.
   */
  animation?: SkeletonAnimation;
  /** Color of the shimmer's band. Default `#ffffff33`. */
  highlight?: Color;
  /** One cycle, in milliseconds. Default 2000 for a pulse, 1600 for a shimmer. */
  period?: number;
  /**
   * Takes focus like a control, so the remote can move onto a placeholder while its content loads
   * (a row of cards): the item that replaces it can then take the focus over. Read once. Default `false`.
   */
  focusable?: boolean;
}

/**
 * An unstyled loading placeholder: a block in the shape of the content to come (a line of text, a
 * poster, an avatar), that pulses or shimmers until the content replaces it. Give it a size and a
 * fill. It takes no focus unless `focusable`, then it is announced as its `label` (default `"Loading"`).
 */
export function Skeleton(props: SkeletonProps): Element {
  const reduced = useReducedMotion();
  const rest = omit(props, "animation", "highlight", "period", "focusable", "alpha", "onLayout", "children", "clip");
  const kind = () => {
    const a = props.animation ?? "pulse";
    return a === "shimmer" && reduced() ? "pulse" : a;
  };
  const period = () => props.period ?? (kind() === "shimmer" ? 1600 : 2000);
  const phase = createLoop(() => ({ period: period(), running: kind() !== "none" }));
  const [laid, setLaid] = createSignal<HostLayout | null>(null);
  const width = () => props.width ?? props.style?.width ?? laid()?.width ?? 0;
  const height = () => props.height ?? props.style?.height ?? laid()?.height ?? 0;
  const alpha = () => (props.alpha ?? 1) * (kind() === "pulse" ? pulse(phase(), 0.5, 1) : 1);
  const band = () => sweepBand(phase(), width(), Math.max(24, width() * 0.15));
  const highlight = () => props.highlight ?? "#ffffff33";

  const content = () => (
    <>
      {kind() === "shimmer" ? (
        <Box x={band().x} y={0} width={band().width} height={height()}>
          {/* Nested strips, each a faint coat of the highlight: brighter towards the middle, soft at the edges. */}
          <For each={STRIPS}>
            {(inset) => <Box x={band().width * inset} y={0} width={band().width * (1 - 2 * inset)} height={height()} color={highlight()} alpha={0.4} />}
          </For>
        </Box>
      ) : null}
      {props.children}
    </>
  );
  const shared = {
    alpha,
    clip: () => props.clip ?? kind() === "shimmer",
    onLayout: (l: HostLayout) => {
      setLaid(l);
      props.onLayout?.(l);
    },
  };
  const boxRest = omit(rest, "label", "onPress", "autofocus", "onFocusChange", "onKeyDown", "disabled");
  return untrack(() => props.focusable) ? (
    <Focusable label="Loading" {...rest} alpha={shared.alpha()} clip={shared.clip()} onLayout={shared.onLayout}>
      {content()}
    </Focusable>
  ) : (
    <Box {...boxRest} alpha={shared.alpha()} clip={shared.clip()} onLayout={shared.onLayout}>
      {content()}
    </Box>
  );
}
