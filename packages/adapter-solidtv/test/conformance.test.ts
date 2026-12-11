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

const KEYS = { enter: ["Enter", 13], left: ["ArrowLeft", 37], up: ["ArrowUp", 38], right: ["ArrowRight", 39], down: ["ArrowDown", 40] } as const;

runConformance("solidtv", {
  async mount(ui) {
    const pointer = mountWithPointer(ui);
    return {
      root: probeNode(pointer.root),
      focused: () => activeElement()?.announce as string | undefined,
      key: (key) => {
        const [name, code] = KEYS[key];
        return pointer.key(name, code);
      },
      focus: (node) => pointer.focus((node as ReturnType<typeof probeNode>).el),
      dispose: pointer.cleanup,
    };
  },
});
