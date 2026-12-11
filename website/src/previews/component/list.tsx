// Live versions of the examples on docs/component/list.
import { Button, List, Switch } from "@tvui-kit/component";

export const usage = () => (
  <List autofocus>
    <Button>Play</Button>
    <Button variant="secondary">Add to list</Button>
    <Button variant="ghost">Trailer</Button>
  </List>
);

export const settings = () => (
  <List orientation="vertical" gap={8} wrap autofocus>
    <Switch label="Autoplay" />
    <Switch label="Subtitles" />
  </List>
);
