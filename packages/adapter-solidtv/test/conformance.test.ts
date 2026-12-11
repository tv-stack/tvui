import { activeElement, ElementNode } from "@solidtv/solid";
import { numberToColor, type Color } from "@tvui-kit/core";
import { runConformance, type ProbeNode, type ProbeStyleKey } from "../../../test/conformance";
import { mountWithPointer } from "./harness";

const FIELD: Record<ProbeStyleKey, string> = {
  x: "x",
  y: "y",
  width: "width",
  height: "height",
  gap: "gap",
  color: "color",
  radius: "borderRadius",
  alpha: "alpha",
  scale: "scale",
  border: "border",
};

const color = (value: unknown) => (typeof value === "number" || typeof value === "string" ? numberToColor(value as number | Color) : value);

const probeNode = (el: ElementNode): ProbeNode & { el: ElementNode } => ({
  el,
  children: () => el.children.filter((c): c is ElementNode => c instanceof ElementNode).map(probeNode),
  text: () => el.text ?? el.children.map((c) => (c as { text?: string }).text ?? "").join(""),
  style: (key) => {
    const value = (el as unknown as Record<string, unknown>)[FIELD[key]];
    if (key === "color") return color(value);
    if (key === "border" && value && typeof value === "object") return { ...value, color: color((value as { color: unknown }).color) };
    return value;
  },
  label: () => el.announce as string | undefined,
  has: (state) => el.states.has(state),
});

const CODES: Record<string, number> = { Enter: 13, Escape: 27, Backspace: 8, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40 };
const KEYS = { enter: ["Enter", 13], left: ["ArrowLeft", 37], up: ["ArrowUp", 38], right: ["ArrowRight", 39], down: ["ArrowDown", 40] } as const;

runConformance("solidtv", {
  async mount(ui) {
    const pointer = mountWithPointer(ui);
    let pressed: { el: ElementNode; type: string } | undefined;
    return {
      root: probeNode(pointer.root),
      focused: () => activeElement()?.announce as string | undefined,
      key: (key) => {
        const [name, code] = KEYS[key];
        return pointer.key(name, code);
      },
      keyDown: (name) => pointer.key(name, CODES[name] ?? name.toUpperCase().charCodeAt(0)),
      click: async (node, x, y) => {
        const el = (node as ReturnType<typeof probeNode>).el;
        const at = [(el.lng.absX ?? 0) + x, (el.lng.absY ?? 0) + y] as const;
        await pointer.move(...at);
        await pointer.click(...at);
      },
      focus: (node) => pointer.focus((node as ReturnType<typeof probeNode>).el),
      press: async (node, x, y, type = "mouse") => {
        const el = (node as ReturnType<typeof probeNode>).el;
        pressed = { el, type };
        const [px, py] = [(el.lng.absX ?? 0) + x, (el.lng.absY ?? 0) + y];
        if (type === "touch") pointer.touchStart(px, py);
        else pointer.mouseDown(px, py);
      },
      drag: async (x, y) => {
        if (!pressed) return;
        const [px, py] = [(pressed.el.lng.absX ?? 0) + x, (pressed.el.lng.absY ?? 0) + y];
        if (pressed.type === "touch") pointer.touchMove(px, py);
        else pointer.mouseMove(px, py);
      },
      release: async (x, y) => {
        if (!pressed) return;
        const [px, py] = [(pressed.el.lng.absX ?? 0) + x, (pressed.el.lng.absY ?? 0) + y];
        if (pressed.type === "touch") pointer.touchEnd(px, py);
        else await pointer.mouseUp(px, py);
      },
      wait: pointer.wait,
      dispose: pointer.cleanup,
    };
  },
});
