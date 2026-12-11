import { runConformance } from "../../../test/conformance";
import { mount, type TestNode } from "./index";

const probeNode = (node: TestNode) => ({
  children: () => node.children.map(probeNode),
  text: () => node.text,
  style: (key: string) => node.get(key as never),
  label: () => node.label,
  has: (state: "$focus" | "$pressed" | "$disabled") => node.states.has(state),
  node,
});

runConformance("test adapter", {
  async mount(ui) {
    const { root, host, dispose } = await mount(ui);
    let pressed: TestNode | undefined;
    return {
      root: probeNode(root),
      focused: () => host.focused()?.label,
      key: async (key) => void host.key(key),
      keyDown: async (name) => void host.keyDown(name),
      click: async (node, x, y) => void (node as ReturnType<typeof probeNode>).node.click(x, y),
      focus: async (node) => void (node as ReturnType<typeof probeNode>).node.focus(),
      press: async (node, x, y, type) => {
        pressed = (node as ReturnType<typeof probeNode>).node;
        pressed.pointerDown(x, y, { pointerType: type ?? "mouse" });
      },
      drag: async (x, y) => void pressed?.pointerMove(x, y),
      release: async (x, y) => void pressed?.pointerUp(x, y),
      wait: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
      dispose,
    };
  },
});
