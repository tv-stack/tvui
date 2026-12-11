import { merge, omit } from "solid-js";
import { easingToCss } from "@tvui-kit/core";
import type { BoxProps, BoxStyle, BoxStyleSheet, Motion, TransitionProp } from "@tvui-kit/base";
import type { NodeProps, NodeStyles } from "@solidtv/solid";

const JUSTIFY = { start: "flexStart", center: "center", end: "flexEnd", "space-between": "spaceBetween" } as const;
const ALIGN = { start: "flexStart", center: "center", end: "flexEnd" } as const;

/** The kit names that @solidtv/solid spells differently; every other prop passes through as it is. */
const RENAMED = ["direction", "justify", "align", "grow", "radius", "clip", "style", "transition"] as const;

type Out = Record<string, unknown>;

/** Writes one kit style key onto `out` in @solidtv/solid's names. */
function assign(out: Out, key: string, value: unknown): void {
  switch (key) {
    case "direction":
      if (value !== undefined) out.display = "flex";
      out.flexDirection = value;
      break;
    case "justify":
      out.justifyContent = value === undefined ? undefined : JUSTIFY[value as keyof typeof JUSTIFY];
      break;
    case "align":
      out.alignItems = value === undefined ? undefined : ALIGN[value as keyof typeof ALIGN];
      break;
    case "grow":
      out.flexGrow = value;
      break;
    case "radius":
      out.borderRadius = value;
      break;
    case "clip":
      out.clipping = value;
      break;
    default:
      out[key] = value;
  }
}

/** A kit style sheet (base look plus `$state` overrides) as @solidtv/solid's `style`. */
export function toNodeStyle(sheet: BoxStyleSheet | undefined): NodeStyles | undefined {
  if (!sheet) return undefined;
  const out: Out = {};
  for (const [key, value] of Object.entries(sheet)) {
    if (key.startsWith("$")) out[key] = toNodeStyle(value as BoxStyle);
    else assign(out, key, value);
  }
  return out as NodeStyles;
}

/** Kit transitions as @solidtv/solid's: the same keys, the easing as a CSS timing function. */
export function toNodeTransition(transition: { [P in TransitionProp]?: Motion } | undefined): NodeProps["transition"] {
  if (!transition) return undefined;
  const out: Out = {};
  for (const [key, motion] of Object.entries(transition) as [string, Motion | undefined][]) {
    if (!motion) continue;
    out[key] = motion.easing === undefined ? { duration: motion.duration } : { duration: motion.duration, easing: easingToCss(motion.easing) };
  }
  return out as NodeProps["transition"];
}

/**
 * Kit box props as @solidtv/solid node props, staying reactive: each renamed prop present in
 * `props` becomes a getter for its @solidtv/solid name, and the rest pass through untouched.
 * `drop` names further kit props a host component handles itself.
 */
export function toNodeProps(props: BoxProps, drop: readonly string[] = []): NodeProps {
  const mapped: Out = {};
  const define = (key: string, get: () => unknown) => Object.defineProperty(mapped, key, { get, enumerable: true, configurable: true });
  const read = (key: string) => (props as Out)[key];
  for (const key of RENAMED) {
    if (!(key in props)) continue;
    if (key === "style") define("style", () => toNodeStyle(props.style));
    else if (key === "transition") define("transition", () => toNodeTransition(props.transition));
    else if (key === "direction") {
      define("display", () => (props.direction === undefined ? undefined : "flex"));
      define("flexDirection", () => props.direction);
    } else {
      const once: Out = {};
      assign(once, key, undefined);
      const [target] = Object.keys(once);
      define(target!, () => {
        const out: Out = {};
        assign(out, key, read(key));
        return out[target!];
      });
    }
  }
  return merge(omit(props, ...RENAMED, ...drop), mapped) as NodeProps;
}
