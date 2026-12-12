// The plain component app with the pointer and the focus-visible extension: the focus look hides while
// the mouse is in use and comes back at the next key. What it adds over plain-component (the adapter's
// pointer is built in; usePointer turns it on).
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { focusVisible } from "@tv-ui/adapter-solidtv/focus-visible";
import { Input, usePointer } from "@tv-ui/component";

createRendererWith([focusVisible]).render(() => {
  usePointer();
  return <Input label="Name" />;
});
