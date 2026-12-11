// The paste-files extension: a paste into a field also hands its files over (an image copied from a
// page, a file from the desktop), as the DOM's File objects in `onPaste`'s second argument. Opt-in:
// `createRendererWith([pasteFiles], options, target)`, from `@tvui-kit/adapter-solidtv/paste-files`.
// Without it, `onPaste` gets the text alone.
import type { HostAdapterExtension, HostFile } from "@tvui-kit/base";

export const pasteFiles: HostAdapterExtension = (adapter) => ({
  ...adapter,
  openTextInput(session) {
    // The paste's files, read ahead of the text input's own paste handler (capture runs first).
    let files: HostFile[] = [];
    const onPaste = (e: ClipboardEvent) => {
      files = Array.from(e.clipboardData?.files ?? [], (f) => ({ name: f.name, type: f.type, size: f.size, data: f }));
    };
    const listen = typeof document !== "undefined" && typeof document.addEventListener === "function";
    if (listen) document.addEventListener("paste", onPaste as EventListener, true);
    const stop = () => listen && document.removeEventListener("paste", onPaste as EventListener, true);
    const handle = adapter.openTextInput({
      ...session,
      onInput: session.onInput,
      onPaste: (text) => {
        const taken = session.onPaste?.(text, { text, files });
        files = [];
        return taken;
      },
      onClose() {
        stop();
        session.onClose?.();
      },
    });
    if (!handle) {
      stop();
      return null;
    }
    return {
      update: handle.update,
      close() {
        stop();
        handle.close();
      },
    };
  },
});
