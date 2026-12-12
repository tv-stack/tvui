// The styled Input beside a styled Sidebar.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, List, Sidebar } from "@tvui-kit/component";

createRenderer().render(() => (
  <List>
    <Sidebar collapsed="auto" items={[{ value: "home", label: "Home" }, { value: "tv", label: "TV" }]} />
    <Input label="Name" />
  </List>
));
