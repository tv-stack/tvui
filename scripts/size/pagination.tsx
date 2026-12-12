// The styled Input with a styled Pagination.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Input, List, Pagination } from "@tv-ui/component";

createRenderer().render(() => (
  <List orientation="vertical">
    <Input label="Name" />
    <Pagination total={20} />
  </List>
));
