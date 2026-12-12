import { expect, test } from "vitest";
import { flush } from "solid-js";
import { createTestHost, mount, type TestNode } from "@tvui-kit/adapter-test";
import type { HostScroll, HostScrollBarInput } from "@tvui-kit/base";
import { ThemeProvider, darkTheme, lightTheme } from "@tvui-kit/component";
import { ScrollBar, scrollBar } from ".";

function scrollHost() {
  const host = createTestHost();
  const bars: HostScrollBarInput[] = [];
  const scroll: HostScroll = {
    watch: (_n, _o, onChange) => (onChange({ content: 3000, viewport: 1000, offset: 0 }), () => {}),
    scrollTo: () => {},
    wheel: () => () => {},
    bar: (_n, _o, input) => (bars.push(input), () => {}),
    pointerActive: () => true,
  };
  host.scroll = scroll;
  return { host, bars };
}

const look = (root: TestNode) => {
  const [track, thumb] = root.children as [TestNode, TestNode];
  return { track: track.get("color"), thumb: thumb.get("color"), width: thumb.props.width };
};

test("the dark theme: a muted track, a mutedForeground thumb that turns foreground under the pointer", async () => {
  const { host, bars } = scrollHost();
  const { root } = await mount(() => <ScrollBar target={{} as never} height={900} />, host);
  expect(look(root)).toEqual({ track: darkTheme.colors.muted, thumb: darkTheme.colors.mutedForeground, width: 8 });
  bars[0]!.hover(true);
  flush();
  expect(look(root)).toEqual({ track: darkTheme.colors.muted, thumb: darkTheme.colors.foreground, width: 16 });
  expect(root.props.transition.alpha).toEqual({ duration: darkTheme.motion.duration, easing: darkTheme.motion.easing });
});

test("the light theme, and the theme's scrollBar tokens", async () => {
  const { host } = scrollHost();
  const { root } = await mount(
    () => (
      <ThemeProvider theme={lightTheme}>
        <ScrollBar target={{} as never} height={900} />
      </ThemeProvider>
    ),
    host,
  );
  expect(look(root)).toEqual({ track: lightTheme.colors.muted, thumb: lightTheme.colors.mutedForeground, width: 8 });

  const custom = { ...darkTheme, scrollBar: { thickness: 4, hoverThickness: 12, track: "#111111ff", thumb: "#999999ff" } } as const;
  const { root: other } = await mount(
    () => (
      <ThemeProvider theme={custom}>
        {scrollBar()({ target: () => ({}) as never, orientation: "vertical", x: 0, y: 0, width: 1920, height: 1080 })}
      </ThemeProvider>
    ),
    scrollHost().host,
  );
  expect(look(other)).toEqual({ track: "#111111ff", thumb: "#999999ff", width: 4 });
  expect([other.props.x, other.props.width]).toEqual([1908, 12]);
});
