// Live versions of the examples on docs/block/settings-list.
import { createSignal } from "solid-js";
import { SettingsList } from "@tvui-kit/block/settings-list";

export const usage = () => {
  const [autoplay, setAutoplay] = createSignal(true);
  const [subtitles, setSubtitles] = createSignal(false);
  const [quality, setQuality] = createSignal("Auto");
  return (
    <SettingsList
      autofocus
      width={1200}
      items={[
        { kind: "toggle", id: "autoplay", label: "Autoplay next episode", value: autoplay(), onChange: setAutoplay },
        { kind: "toggle", id: "subtitles", label: "Subtitles", value: subtitles(), onChange: setSubtitles },
        { kind: "choice", id: "quality", label: "Video quality", description: "Higher quality uses more data", options: ["Auto", "High", "Medium", "Low"], value: quality(), onChange: setQuality },
        { kind: "link", id: "account", label: "Account", value: "alex@example.com", onPress: () => console.log("account") },
        { kind: "link", id: "about", label: "About", onPress: () => console.log("about") },
      ]}
    />
  );
};
