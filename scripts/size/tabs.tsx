// The styled Input with a styled Tabs bar: what the component costs on top of the plain styled Input.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, List, Tabs } from "@tvui-kit/component";

createRenderer().render(() => (
  <List orientation="vertical">
    <Tabs items={[{ value: "home", label: "Home" }, { value: "movies", label: "Movies" }]} />
    <Input label="Name" />
  </List>
));
