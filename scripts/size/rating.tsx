// The styled Input and a styled Rating: what the rating modules cost.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, Rating } from "@tvui-kit/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <Rating label="Your rating" defaultValue={3} />
  </>
));
