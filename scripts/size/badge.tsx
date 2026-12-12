// The styled Input with a count badge: the Badge module, no images.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Badge, Input } from "@tvui-kit/component";

createRenderer().render(() => (
  <Badge count={3}>
    <Input label="Name" />
  </Badge>
));
