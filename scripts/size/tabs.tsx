// The styled Input with a styled Tabs bar: what the component costs on top of the plain styled Input.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Input, List, Tabs } from "@tv-ui/component";

createRenderer().render(() => (
  <List orientation="vertical">
    <Tabs items={[{ value: "home", label: "Home" }, { value: "movies", label: "Movies" }]} />
    <Input label="Name" />
  </List>
));
