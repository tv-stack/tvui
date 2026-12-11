// The opt-in Input extensions on the solidtv adapter, through DOM-shaped events: a right click opens
// the menu in the overlay, a long press the touch menu; pasted files and the async clipboard.
import { afterEach, describe, expect, test, vi } from "vitest";
import { flush } from "solid-js";
import { ElementNode, activeElement } from "@solidtv/solid";
import { Box, Input, extendAdapter, type HostPasteData, type TextField } from "@tvui-kit/base";
import { contextMenu } from "@tvui-kit/base/input/context-menu";
import { touchMenu } from "@tvui-kit/base/input/touch-menu";
import { createTokenTable, tokens } from "@tvui-kit/base/input/tokens";
import { solidtv } from "../src";
import { overlay } from "../src/overlay";
import { rightClick } from "../src/right-click";
import { clipboard, domClipboard } from "../src/clipboard";
import { pasteFiles } from "../src/paste-files";
import { mountWithPointer } from "./harness";

const adapter = extendAdapter(solidtv, overlay, rightClick, clipboard);
const layers = (root: ElementNode) => root.children.filter((c): c is ElementNode => c instanceof ElementNode && c.zIndex === 100000);
const labels = (layer: ElementNode | undefined): string[] => {
  const out: string[] = [];
  const walk = (n: ElementNode) => {
    if (n.announce) out.push(n.announce as string);
    n.children.forEach((c) => c instanceof ElementNode && walk(c));
  };
  if (layer) walk(layer);
  return out;
};

describe("the right-click menu on solidtv", () => {
  let app: ReturnType<typeof mountWithPointer> | undefined;
  afterEach(() => {
    app?.cleanup();
    app = undefined;
  });

  // At fontSize 20 the fallback measure gives 10 per character. The field sits in a stage-sized app,
  // whose top node the overlay goes on.
  const mount = (ui: () => ReturnType<typeof Input>) =>
    (app = mountWithPointer(
      () => (
        <Box width={1920} height={1080}>
          {ui()}
        </Box>
      ),
      {},
      adapter,
    ));

  test("a right click moves the caret, keeps the browser's menu away, and opens the kit's in the overlay with focus", async () => {
    let field!: TextField;
    const pointer = mount(() => (
      <Input label="Name" width={300} fontSize={20} defaultValue="hello world" extensions={[contextMenu()]} fieldRef={(f) => (field = f)} />
    ));
    const e = pointer.contextMenu(31, 10);
    expect(e.defaultPrevented).toBe(true);
    await pointer.wait(0);
    flush();
    expect(field.editing()).toBe(true);
    expect(field.selection()).toEqual({ anchor: 3, focus: 3 });
    const [layer] = layers(pointer.root);
    expect(labels(layer)).toEqual(["Paste", "Select all"]);
    // Below the pointer, on top of the app.
    expect([layer!.x, layer!.y]).toEqual([31, 10]);
    expect(activeElement()?.announce).toBe("Paste");
    // Down, Enter: Select all, then focus is back on the editing field.
    await pointer.key("ArrowDown", 40);
    expect(activeElement()?.announce).toBe("Select all");
    await pointer.key("Enter", 13);
    expect(field.selection()).toEqual({ anchor: 0, focus: 11 });
    expect(layers(pointer.root)).toHaveLength(0);
    expect(activeElement()?.announce).toContain("Name");
    expect(field.editing()).toBe(true);
  });

  test("Escape closes it; a click elsewhere closes it too", async () => {
    let field!: TextField;
    const pointer = mount(() => (
      <Input label="Name" width={300} fontSize={20} defaultValue="hello" extensions={[contextMenu()]} fieldRef={(f) => (field = f)} />
    ));
    pointer.contextMenu(11, 10);
    await pointer.wait(0);
    expect(layers(pointer.root)).toHaveLength(1);
    await pointer.key("Escape", 27);
    expect(layers(pointer.root)).toHaveLength(0);
    expect(field.editing()).toBe(true);
    pointer.contextMenu(11, 10);
    await pointer.wait(0);
    expect(layers(pointer.root)).toHaveLength(1);
    pointer.mouseDown(1900, 1000);
    await pointer.mouseUp(1900, 1000);
    expect(layers(pointer.root)).toHaveLength(0);
  });

  test("a click on an item runs it: Copy goes to the browser's clipboard", async () => {
    let copied = "";
    vi.stubGlobal("navigator", { clipboard: { writeText: async (t: string) => void (copied = t) } });
    const pointer = mount(() => <Input label="Name" width={300} fontSize={20} defaultValue="hello world" extensions={[contextMenu()]} />);
    // A double click selects "world"; a right click inside keeps it.
    await pointer.click(81, 10, { detail: 2 });
    pointer.contextMenu(91, 10);
    await pointer.wait(0);
    const [layer] = layers(pointer.root);
    expect(labels(layer)).toEqual(["Cut", "Copy", "Paste", "Select all"]);
    const copy = (layer!.children[0] as ElementNode).children[0]!.children[1] as ElementNode;
    const at = [(copy.lng.absX as number) + 5, (copy.lng.absY as number) + 5] as const;
    await pointer.move(...at);
    await pointer.click(...at);
    await pointer.wait(0);
    expect(copied).toBe("world");
  });

  test("without the extension a right click is left to the browser", () => {
    const pointer = mount(() => <Input label="Name" width={300} fontSize={20} defaultValue="hello" />);
    expect(pointer.contextMenu(11, 10).defaultPrevented).toBe(false);
  });
});

describe("the touch menu on solidtv", () => {
  test("a long press selects the word and shows the bar above it; it steps aside while the finger is down", async () => {
    let field!: TextField;
    const pointer = mountWithPointer(
      () => (
        <Box width={1920} height={1080}>
          <Input label="Notes" y={200} width={300} fontSize={20} defaultValue="hello big world" extensions={[touchMenu()]} fieldRef={(f) => (field = f)} />
        </Box>
      ),
      {},
      extendAdapter(solidtv, overlay),
    );
    try {
      pointer.touchStart(73, 210);
      await pointer.wait(600);
      pointer.touchEnd(73, 210);
      await pointer.wait(0);
      expect(field.selection()).toEqual({ anchor: 6, focus: 9 });
      const [layer] = layers(pointer.root);
      expect(labels(layer)).toEqual(["Cut", "Copy", "Paste", "Select all"]);
      expect((layer!.y as number) + (layer!.height as number)).toBeLessThanOrEqual(200);
      // A finger on the field hides it, without closing it.
      pointer.touchStart(20, 210);
      await pointer.wait(0);
      expect(layers(pointer.root)).toHaveLength(0);
    } finally {
      pointer.cleanup();
    }
  });
});

describe("pasteFiles", () => {
  afterEach(() => vi.unstubAllGlobals());

  test("a paste hands its files to onPaste, as the DOM's File objects; without it, the text alone", () => {
    let input!: EventTarget & { value: string; selectionStart: number; selectionEnd: number; focus(): void; remove(): void };
    const doc = Object.assign(new EventTarget(), {
      createElement: () =>
        (input = Object.assign(new EventTarget(), {
          style: {},
          value: "",
          selectionStart: 0,
          selectionEnd: 0,
          setAttribute() {},
          setSelectionRange() {},
          focus() {},
          blur() {},
          remove() {},
        }) as unknown as typeof input),
      body: { appendChild() {} },
    });
    vi.stubGlobal("document", doc);
    const file = { name: "cat.png", type: "image/png", size: 42 };
    const clipboardData = { getData: () => "", files: [file] };
    const paste = () => Object.assign(new Event("paste", { cancelable: true }), { clipboardData });
    const seen: [string, HostPasteData | undefined][] = [];
    const session = {
      value: "",
      selectionStart: 0,
      selectionEnd: 0,
      onInput() {},
      onPaste: (text: string, data?: HostPasteData) => (seen.push([text, data]), true),
    };

    const handle = pasteFiles(solidtv).openTextInput(session)!;
    // The capture phase on the document, then the input itself.
    doc.dispatchEvent(paste());
    const onInput = paste();
    input.dispatchEvent(onInput);
    expect(seen[0]).toEqual(["", { text: "", files: [{ name: "cat.png", type: "image/png", size: 42, data: file }] }]);
    expect(onInput.defaultPrevented).toBe(true);
    handle.close();

    solidtv.openTextInput(session);
    input.dispatchEvent(paste());
    expect(seen[1]).toEqual(["", undefined]);
  });
});

describe("the clipboard extension", () => {
  afterEach(() => vi.unstubAllGlobals());

  test("reads text and files from the async Clipboard API, and resolves null when refused", async () => {
    const png = { size: 3, text: async () => "" };
    vi.stubGlobal("navigator", {
      clipboard: {
        read: async () => [
          { types: ["text/plain", "image/png"], getType: async (t: string) => (t === "text/plain" ? { size: 2, text: async () => "hi" } : png) },
        ],
      },
    });
    expect(await domClipboard.read()).toEqual({ text: "hi", files: [{ name: "", type: "image/png", size: 3, data: png }] });
    vi.stubGlobal("navigator", {
      clipboard: { read: async () => Promise.reject(new Error("denied")), writeText: async () => Promise.reject(new Error("denied")) },
    });
    expect(await domClipboard.read()).toBeNull();
    expect(await domClipboard.writeText("x")).toBe(false);
    vi.stubGlobal("navigator", {});
    expect(await domClipboard.read()).toBeNull();
  });
});

describe("inline tokens on solidtv", () => {
  let app: ReturnType<typeof mountWithPointer> | undefined;
  afterEach(() => {
    app?.cleanup();
    app = undefined;
  });

  test("the text leaves room for a chip, the chip is drawn there, and a click on it activates it", async () => {
    let field!: TextField;
    const table = createTokenTable();
    const ada = table.charFor({ id: "1", label: "Ada", kind: "person" });
    const onActivate = vi.fn();
    const pointer = (app = mountWithPointer(
      () => (
        <Box width={1920} height={1080}>
          <Input
            label="To"
            width={600}
            fontSize={20}
            lineHeight={30}
            defaultValue={`to ${ada} now`}
            extensions={[tokens({ table, onActivate })]}
            fieldRef={(f) => (field = f)}
          />
        </Box>
      ),
      {},
      adapter,
    ));
    flush();
    const texts: ElementNode[] = [];
    const walk = (n: ElementNode) => {
      if (typeof n.text === "string") texts.push(n);
      n.children.forEach((c) => c instanceof ElementNode && walk(c));
    };
    walk(pointer.root);
    // "Ada" at 18 pixels (9 per character) + 8 either side is 43: five 10-pixel spaces.
    expect(texts.map((t) => t.text)).toContain(`to ${" ".repeat(5)} now`);
    const chip = texts.find((t) => t.text === "Ada")!;
    expect(chip).toBeTruthy();
    expect(chip.parent!.parent!.x).toBe(30);
    await pointer.click(50, 10);
    flush();
    expect(onActivate).toHaveBeenCalledWith(expect.objectContaining({ label: "Ada" }), 3);
    expect(field.selection()).toEqual({ anchor: 3, focus: 4 });
  });
});
