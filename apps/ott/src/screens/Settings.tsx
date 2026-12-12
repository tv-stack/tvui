import { Box } from "@tvui-kit/component";
import { SettingsList } from "@tvui-kit/block/settings-list";
import { appRoot, back, paths, push } from "../router";
import { audio, autoplay, profile, quality, setAudio, setAutoplay, setQuality, setShowScrollBars, setSubtitles, showScrollBars, subtitles } from "../state";
import { Shell } from "./Shell";
import { bars } from "../scrollbars";
import { inset } from "../desktop";

export function Settings() {
  return (
    <Shell section="settings">
      <Box x={inset} width={1200}>
        <SettingsList
          autofocus
          width={1200}
          onBack={back}
          scrollBar={bars}
          items={[
            { kind: "toggle", id: "autoplay", label: "Autoplay next episode", value: autoplay(), onChange: setAutoplay },
            { kind: "toggle", id: "subtitles", label: "Subtitles", value: subtitles(), onChange: setSubtitles },
            // Desktop only: a TV has no scroll bars to show.
            ...(bars ? [{ kind: "toggle" as const, id: "scroll-bars", label: "Show scroll bars", value: showScrollBars(), onChange: setShowScrollBars }] : []),
            { kind: "choice", id: "quality", label: "Video quality", description: "Higher quality uses more data", options: ["Auto", "High", "Medium", "Low"], value: quality(), onChange: setQuality },
            { kind: "choice", id: "audio", label: "Audio language", options: ["English", "Spanish", "French", "Japanese"], value: audio(), onChange: setAudio },
            { kind: "link", id: "downloads", label: "Downloads", value: "None", onPress: () => push(paths.message("downloads")) },
            { kind: "link", id: "network", label: "Test connection", description: "Shows the error screen", onPress: () => push(paths.message("offline")) },
            { kind: "link", id: "profile", label: "Switch profile", value: profile().name, onPress: () => push(appRoot) },
          ]}
        />
      </Box>
    </Shell>
  );
}
