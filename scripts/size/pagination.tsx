// The styled Input with a styled Pagination.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, List, Pagination } from "@tvui-kit/component";

createRenderer().render(() => (
  <List orientation="vertical">
    <Input label="Name" />
    <Pagination total={20} />
  </List>
));
