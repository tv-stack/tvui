// The styled Input taking pasted images: the onPaste prop, and the adapter's paste-files extension.
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { pasteFiles } from "@tvui-kit/adapter-solidtv/paste-files";
import { Input } from "@tvui-kit/component";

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
