// The styled Input and a styled Rating: what the rating modules cost, its default stars (the Icon
// module, `star` and `starHalf`) included. The image extension is left out: the icon app counts it.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Input, Rating } from "@tv-ui/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <Rating label="Your rating" defaultValue={3} />
  </>
));
