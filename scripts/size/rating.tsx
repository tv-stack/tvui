// The styled Input and a styled Rating: what the rating modules cost, its default stars (the Icon
// module, `star` and `starHalf`) included. The image extension is left out: the icon app counts it.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, Rating } from "@tvui-kit/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <Rating label="Your rating" defaultValue={3} />
  </>
));
