import { expect, test, vi } from "vitest";
import { createSignal, flush } from "solid-js";
import { mount, type TestNode } from "@tvui-kit/adapter-test";
import { Text } from "../host";
import { Pagination } from "./Pagination";

const settle = async () => {
  await Promise.resolve();
  await Promise.resolve();
  flush();
};
const show = (root: TestNode) => root.children.map((c) => c.children[0]?.text ?? "").join(" ");

test("shows Previous, a window of pages with gaps, Next; pressing a page focuses it in its new slot", async () => {
  const onPageChange = vi.fn();
  const { root, host } = await mount(() => <Pagination total={20} onPageChange={onPageChange} />);
  expect(show(root)).toBe("Previous page 1 2 3 4 5 … 20 Next page");
  expect(root.children[0]!.focusable).toBe(false);
  expect(root.children[6]!.focusable).toBe(false);
  root.children[5]!.focus();
  host.key("enter");
  await settle();
  expect(onPageChange).toHaveBeenLastCalledWith(5);
  expect(show(root)).toBe("Previous page 1 … 4 5 6 … 20 Next page");
  expect(host.focused()?.label).toBe("Page 5 of 20, current");
  expect(host.focused()).toBe(root.children[4]);
  expect(root.children[0]!.focusable).toBe(true);
});

test("Next keeps the focus until the last page, then hands it to the current page", async () => {
  const { root, host } = await mount(() => <Pagination total={3} defaultPage={2} />);
  root.children[4]!.focus();
  expect(host.focused()?.label).toBe("Next page");
  host.key("enter");
  await settle();
  expect(host.focused()?.label).toBe("Page 3 of 3, current");
});

test("Page Up and Down, Home and End change the page from any button; the arrows skip the gaps", async () => {
  const [page, setPage] = createSignal(10);
  const { root, host } = await mount(() => <Pagination total={20} page={page()} onPageChange={setPage} />);
  root.children[4]!.focus();
  expect(host.focused()?.label).toBe("Page 10 of 20, current");
  host.keyDown("PageDown");
  await settle();
  expect(page()).toBe(11);
  host.keyDown("End");
  await settle();
  expect(page()).toBe(20);
  expect(host.focused()?.label).toBe("Page 20 of 20, current");
  host.keyDown("Home");
  await settle();
  expect(page()).toBe(1);
  // From page 5 (slot 5) Right skips the gap and lands on 20.
  root.children[5]!.focus();
  host.key("right");
  expect(host.focused()?.label).toBe("Page 20 of 20");
});

test("compact: the controls and a status; first and last buttons; disabled", async () => {
  const { root } = await mount(() => <Pagination total={8} defaultPage={3} pages={false} firstLast />);
  expect(show(root)).toBe("First page Previous page 3 / 8 Next page Last page");
  root.children[4]!.click();
  await settle();
  expect(root.children[2]!.children[0]!.text).toBe("8 / 8");
  const off = await mount(() => <Pagination total={8} disabled />);
  expect(off.root.children.some((c) => c.focusable)).toBe(false);
});

test("dots: every page, drawn your own way", async () => {
  const { root } = await mount(() => (
    <Pagination total={5} siblings={5} previousNext={false} renderPage={(p, s) => <Text>{`${p}${s().current ? "*" : ""}`}</Text>} />
  ));
  expect(root.children.map((c) => c.children[0]!.text)).toEqual(["1*", "2", "3", "4", "5"]);
});
