import { merge, omit, type Element } from "solid-js";
import { ScrollBar as BaseScrollBar, scrollBarRect, scrollBarShow, type ScrollBarOptions as BaseScrollBarOptions, type ScrollBarProps as BaseScrollBarProps } from "@tvui-kit/base/scroll-bar";
import type { OmitProps, ScrollBarFeature, ThemeTokens } from "@tvui-kit/base";
import { useTheme } from "../theme";

export { ScrollBarProvider, type ScrollBarProviderProps, type ScrollBarShow, type ScrollMetrics } from "@tvui-kit/base/scroll-bar";

type Look = "track" | "thumb" | "thumbActive";

export interface ScrollBarProps extends OmitProps<BaseScrollBarProps, Look> {}

/** The theme's scroll bar: its `scrollBar` tokens, else `muted`, `mutedForeground` and `foreground`. */
function themed(theme: ThemeTokens) {
  const t = theme.scrollBar;
  return {
    thickness: t?.thickness ?? 8,
    hoverThickness: t?.hoverThickness ?? 16,
    minThumb: t?.minThumb ?? 48,
    track: { color: t?.track ?? theme.colors.muted },
    thumb: { color: t?.thumb ?? theme.colors.mutedForeground },
    thumbActive: { color: t?.thumbActive ?? theme.colors.foreground },
    motion: { duration: theme.motion.duration, easing: theme.motion.easing },
  };
}

/**
 * A scroll bar for a List, in the theme's look: a `muted` track and a `mutedForeground` thumb that
 * turns `foreground` and thickens while the pointer is over it or drags it (or the theme's
 * `scrollBar` tokens). It shows while the pointer is in use and hides after a remote key. Opt-in:
 * `import { ScrollBar } from "@tvui-kit/component/scroll-bar"`.
 */
export function ScrollBar(props: ScrollBarProps): Element {
  const theme = useTheme();
  return <BaseScrollBar {...(merge(themed(theme), props) as BaseScrollBarProps)} />;
}

/** Props of the bar a {@link scrollBar} feature draws. */
export type ScrollBarOptions = OmitProps<BaseScrollBarOptions, Look>;

/**
 * A scroll bar for a block's List, in the theme's look, for its `scrollBar` prop:
 * `<CardGrid scrollBar={scrollBar()} />`, `<SettingsList scrollBar={scrollBar({ show: "always" })} />`.
 * A vertical list's bar sits over its right edge. A row (a rail) gets the wheel and no bar, unless
 * `horizontal` is on: then its bar sits just under its cards.
 */
export function scrollBar(options: ScrollBarOptions = {}): ScrollBarFeature {
  const rest = omit(options, "placement", "horizontal", "show");
  return (slot) => {
    const theme = useTheme();
    const look = themed(theme);
    const across = () => Math.max(options.thickness ?? look.thickness, options.hoverThickness ?? look.hoverThickness);
    const rect = () => scrollBarRect(slot, across(), options.placement);
    return (
      <ScrollBar
        {...rest}
        show={scrollBarShow(slot, options)}
        target={slot.target}
        orientation={slot.orientation}
        x={rect().x}
        y={rect().y}
        width={rect().width}
        height={rect().height}
      />
    );
  };
}
