// The page inside each preview iframe: one live app on a 1920x1080 stage, driven by the keyboard
// like a remote, or by the mouse. This part is the same for every adapter: it picks the preview
// (?id=), the theme (?theme=) and the adapter (?adapter=, default "solidtv"), and hands them to that
// adapter's stage factory in ./stages, which creates the renderer on a canvas and mounts ./frame.
import { Text, darkTheme, lightTheme } from "@tvui-kit/component";
import type { StageFactory } from "./frame";
import { previews } from "./index";

const stages: Record<string, () => Promise<{ start: StageFactory }>> = {
  solidtv: () => import("./stages/solidtv"),
};

const params = new URLSearchParams(location.search);
const Preview = previews[params.get("id") ?? ""] ?? (() => <Text fontSize={40}>Unknown preview</Text>);
const theme = params.get("theme") === "light" ? lightTheme : darkTheme;
const load = stages[params.get("adapter") ?? "solidtv"] ?? stages.solidtv!;

// Arrows and Enter belong to the remote: they must not scroll the docs page around the frame.
addEventListener("keydown", (e) => {
  if (e.key.startsWith("Arrow") || e.key === "Enter" || e.key === " ") e.preventDefault();
});

const { start } = await load();
await start({ Preview, theme, target: "app" });
