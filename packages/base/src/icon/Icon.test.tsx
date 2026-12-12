import { afterEach, expect, test, vi } from "vitest";
import { flush } from "solid-js";
import { createTestHost, mount } from "@tvui-kit/adapter-test";
import { star } from "@tvui-kit/core/icons";
import { Icon } from "./Icon";

afterEach(() => void vi.useRealTimers());

test("icon data becomes a white SVG tinted with color, at its size", async () => {
  const { root } = await mount(() => <Icon icon={star} size={48} color="#facc15ff" fill />);
  expect(root.kind).toBe("image");
  expect(root.props.svg).toBe(true);
  expect(root.props.fit).toBe("contain");
  expect(root.props.width).toBe(48);
  expect(root.props.height).toBe(48);
  expect(root.props.color).toBe("#facc15ff");
  const svg = decodeURIComponent((root.props.src as string).replace("data:image/svg+xml,", ""));
  expect(svg).toContain('stroke="#fff"');
  expect(svg).toContain('fill="#fff"');
  expect(svg).toContain(star.body);
});

test("an svg of its own, or an image address; white by default", async () => {
  const { root } = await mount(() => <Icon svg="<svg/>" />);
  expect(root.props.src).toBe("data:image/svg+xml,%3Csvg%2F%3E");
  expect(root.props.width).toBe(24);
  expect(root.props.color).toBe("#ffffffff");
  const { root: logo } = await mount(() => <Icon src="logo.png" size={64} rotation={Math.PI} />);
  expect(logo.props.src).toBe("logo.png");
  expect(logo.props.svg).toBe(false);
  expect(logo.props.rotation).toBe(Math.PI);
});

test("spin: one more turn each period, as a linear transition", async () => {
  vi.useFakeTimers();
  const { root } = await mount(() => <Icon icon={star} spin={800} />);
  expect(root.props.rotation).toBe(0);
  expect(root.props.transition).toEqual({ rotation: { duration: 800, easing: "linear" } });
  vi.advanceTimersByTime(1);
  flush();
  expect(root.props.rotation).toBeCloseTo(Math.PI * 2);
  vi.advanceTimersByTime(800);
  flush();
  expect(root.props.rotation).toBeCloseTo(Math.PI * 4);
});

test("an adapter without images draws an empty box of the icon's size", async () => {
  const host = createTestHost();
  delete (host as { Image?: unknown }).Image;
  const { root } = await mount(() => <Icon icon={star} size={32} />, host);
  expect(root.kind).toBe("box");
  expect(root.get("width")).toBe(32);
});
