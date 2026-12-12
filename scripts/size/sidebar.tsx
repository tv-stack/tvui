// The styled Input beside a styled Sidebar.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Input, List, Sidebar } from "@tv-ui/component";

createRenderer().render(() => (
  <List>
    <Sidebar collapsed="auto" items={[{ value: "home", label: "Home" }, { value: "tv", label: "TV" }]} />
    <Input label="Name" />
  </List>
));
