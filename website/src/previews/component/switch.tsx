// Live versions of the examples on docs/component/switch.
import { createSignal } from "solid-js";
import { List, Switch } from "@tvui-kit/component";

export const usage = () => <Switch autofocus label="Autoplay next episode" defaultPressed />;

export const controlled = () => {
  const [subtitles, setSubtitles] = createSignal(false);
  return <Switch autofocus label="Subtitles" pressed={subtitles()} onPressedChange={setSubtitles} />;
};

export const settings = () => (
  <List orientation="vertical" autofocus>
    <Switch label="Autoplay" defaultPressed />
    <Switch label="Subtitles" />
    <Switch label="Audio description" disabled />
  </List>
);
