// The styled Input with a count badge: the Badge module, no images.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Badge, Input } from "@tv-ui/component";

createRenderer().render(() => (
  <Badge count={3}>
    <Input label="Name" />
  </Badge>
));
