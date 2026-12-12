// Live versions of the examples on docs/block/top-nav.
import { createSignal } from "solid-js";
import { Button, Text, useTheme } from "@tvui-kit/component";
import { TopNav } from "@tvui-kit/block/top-nav";

const sections = [
  { id: "home", label: "Home" },
  { id: "movies", label: "Movies" },
  { id: "series", label: "Series" },
  { id: "kids", label: "Kids", disabled: true },
  { id: "search", label: "Search" },
];

export const usage = () => {
  const theme = useTheme();
  const [active, setActive] = createSignal("home");
  return (
    <TopNav
      autofocus
      width={1600}
      items={sections}
      active={active()}
      onActivate={setActive}
      start={<Text fontSize={theme.typography.lg.fontSize} color={theme.colors.foreground}>OTT demo</Text>}
      end={<Button variant="ghost" size="sm">Profile</Button>}
    />
  );
};
