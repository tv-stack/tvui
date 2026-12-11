// The clipboard extension: the browser's async Clipboard API, for a menu's Copy and Paste. Opt-in:
// `createRendererWith([clipboard], options, target)`. A browser asks for permission to read it, or
// refuses outside a secure (https) page: the calls then resolve `false` and `null`, and the kit
// falls back on its own clipboard.
import type { HostAdapterExtension, HostClipboard, HostFile } from "@tvui-kit/base";

type AsyncClipboard = {
  writeText?(text: string): Promise<void>;
  readText?(): Promise<string>;
  read?(): Promise<{ types: readonly string[]; getType(type: string): Promise<Blob> }[]>;
};

const api = () => (typeof navigator !== "undefined" ? (navigator as { clipboard?: AsyncClipboard }).clipboard : undefined);

export const domClipboard: HostClipboard = {
  async writeText(text) {
    try {
      await api()!.writeText!(text);
      return true;
    } catch {
      return false;
    }
  },
  async read() {
    const c = api();
    try {
      if (!c?.read) return c?.readText ? { text: await c.readText(), files: [] } : null;
      let text = "";
      const files: HostFile[] = [];
      for (const item of await c.read()) {
        for (const type of item.types) {
          const blob = await item.getType(type);
          if (type === "text/plain") text ||= await blob.text();
          else if (!type.startsWith("text/")) files.push({ name: "", type, size: blob.size, data: blob });
        }
      }
      return { text, files };
    } catch {
      return null;
    }
  },
};

/** Adds `clipboard`: the browser's clipboard, for menus. */
export const clipboard: HostAdapterExtension = (adapter) => ({ ...adapter, clipboard: domClipboard });
