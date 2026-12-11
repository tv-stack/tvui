// Live versions of the examples on docs/base/menu.
import { createSignal, onSettled } from "solid-js";
import { Button, Focusable, List, Menu, Text, createMenuTrigger, type MenuEntry } from "@tvui-kit/base";
import { look } from "./look";

/** A button that opens `items`; `open` shows the menu as the page loads, so the example shows it. */
function MenuDemo(props: { items: readonly MenuEntry[]; label: string; open?: boolean; width?: number }) {
  const menu = createMenuTrigger();
  if (props.open) onSettled(() => menu.show());
  return (
    <>
      <Button autofocus label={props.label} width={props.width ?? 220} height={64} style={look} {...menu.button}>
        <Text fontSize={30}>{props.label}</Text>
      </Button>
      <Menu items={props.items} {...menu.menu} label={props.label} />
    </>
  );
}

export const usage = () => {
  const [last, setLast] = createSignal("Nothing chosen yet");
  return (
    <List orientation="vertical" gap={32}>
      <MenuDemo
        open
        label="Options"
        items={[
          { label: "Play from the start", onSelect: () => setLast("Play from the start") },
          { label: "Add to my list", onSelect: () => setLast("Add to my list") },
          { type: "separator" },
          { label: "Not interested", onSelect: () => setLast("Not interested") },
        ]}
      />
      <Text fontSize={30} color="#a3a3a3ff">{last()}</Text>
    </List>
  );
};

export const checkable = () => {
  const [subtitles, setSubtitles] = createSignal(true);
  const [quality, setQuality] = createSignal("Auto");
  return (
    <MenuDemo
      open
      label="Playback"
      items={[
        { type: "checkbox", label: "Subtitles", checked: subtitles(), onCheckedChange: setSubtitles },
        { type: "separator" },
        { type: "label", label: "Quality" },
        ...["Auto", "1080p", "720p"].map((q) => ({ type: "radio" as const, label: q, checked: quality() === q, onSelect: () => setQuality(q) })),
      ]}
    />
  );
};

export const submenu = () => (
  <MenuDemo
    open
    label="Settings"
    items={[
      { type: "submenu", label: "Audio", hint: "English", items: [{ type: "radio", label: "English", checked: true }, { type: "radio", label: "Spanish", checked: false }] },
      { type: "submenu", label: "Subtitles", hint: "Off", items: [{ type: "radio", label: "Off", checked: true }, { type: "radio", label: "English", checked: false }] },
      { label: "Report a problem", description: "Sends the last minute of logs" },
    ]}
  />
);

function Poster(props: { title: string; autofocus?: boolean; onPlay: (title: string) => void }) {
  const menu = createMenuTrigger();
  const [chosen, setChosen] = createSignal("");
  return (
    <>
      <Focusable autofocus={props.autofocus} label={props.title} width={240} height={340} style={{ ...look, direction: "column" }} {...menu.context(() => props.onPlay(props.title))}>
        <Text fontSize={30}>{props.title}</Text>
        <Text fontSize={24} color="#a3a3a3ff">{chosen()}</Text>
      </Focusable>
      <Menu
        {...menu.menu}
        label={props.title}
        items={[
          { label: "Play", onSelect: () => props.onPlay(props.title) },
          { label: "Add to my list", onSelect: () => setChosen("In my list") },
          { label: "Remove from row", destructive: true, onSelect: () => setChosen("Removed") },
        ]}
      />
    </>
  );
}

export const contextMenu = () => {
  const [played, setPlayed] = createSignal("Right-click, long-press or press the Menu key on a poster");
  return (
    <List orientation="vertical" gap={32}>
      <List gap={24}>
        {["Dune", "Arrival", "Heat"].map((title, i) => (
          <Poster title={title} autofocus={i === 0} onPlay={(t) => setPlayed(`Playing ${t}`)} />
        ))}
      </List>
      <Text fontSize={30} color="#a3a3a3ff">{played()}</Text>
    </List>
  );
};
