// The styled Input taking pasted images: the onPaste prop, and the adapter's paste-files extension.
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { pasteFiles } from "@tv-ui/adapter-solidtv/paste-files";
import { Input } from "@tv-ui/component";

createRendererWith([pasteFiles]).render(() => (
  <Input
    label="Message"
    onPaste={(_text, data) => {
      const images = data?.files.filter((f) => f.type.startsWith("image/")) ?? [];
      if (images.length) console.log(images.map((f) => f.name));
      return images.length > 0;
    }}
  />
));
