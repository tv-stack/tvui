// The focus-entry extension: after the pointer scrolled a list (the wheel, a bar, a drag, a swipe),
// a key that enters that list lands on its item that shows in full nearest the focus it comes from
// (the same column, else the closest to the view), without scrolling it, instead of scrolling back to
// the item the list remembered. Where no item of that list shows in full, the default stays: the
// remembered item, scrolled into place. Once focus is in, keys scroll that list as they always do.
// Opt-in, after `scroll`:
// `createRendererWith([scroll, nearestVisible], options, target)`, from
// `@tvui-kit/adapter-solidtv/focus-entry`. Runs on the first key after a pointer scroll only.
import { ElementNode, activeElement } from "@solidtv/solid";
import type { HostAdapterExtension } from "@tvui-kit/base";
import { firstFocusable } from "./host";
import { setKeyEntry } from "./scroll";
import { listView, orientationOf, placeOf, sizeOf } from "./view";
import type { Orientation } from "@tvui-kit/core";

/** Whether giving `child` focus lands on something: a focusable itself, or one inside it. */
const takesFocus = (child: ElementNode) => !child.skipFocus && (!!child.onEnter || !!firstFocusable(child) || (child.forwardFocus !== undefined && child.children.length > 0));

/** The child of `list` that shows in full nearest `center` (a stage position along the list), if one does. */
function nearestShown(list: ElementNode, o: Orientation, center: number): number {
  const view = listView(list, o);
  const size = sizeOf(o);
  let best = -1;
  let distance = Infinity;
  list.children.forEach((child, i) => {
    if (!(child instanceof ElementNode) || !takesFocus(child)) return;
    const start = placeOf(child, o);
    const end = start + ((child[size] as number) || 0);
    if (start < view.at - 0.5 || end > view.end + 0.5) return;
    const d = Math.abs((start + end) / 2 - center);
    if (d < distance) [best, distance] = [i, d];
  });
  return best;
}

/** The focused node's center on the stage along `o`. */
const centerOf = (node: ElementNode, o: Orientation) => placeOf(node, o) + ((node[sizeOf(o)] as number) || 0) / 2;

/**
 * The first key after the pointer scrolled: each list the pointer scrolled that does not hold the
 * focus gets, as the child a key entering it lands on, the one that shows in full nearest the focus
 * (the same column or row, else the closest to the view). The list that holds the focus is left to
 * the key, which goes on from the focused item as if it showed.
 */
function enterNearest(moved: Set<ElementNode>): void {
  const focused = activeElement() as ElementNode | undefined;
  if (!focused) return;
  const path = new Set<ElementNode>();
  for (let list = focused.parent; list; list = list.parent) path.add(list);
  for (const list of moved) {
    if (path.has(list)) continue;
    const o = orientationOf(list);
    const index = nearestShown(list, o, centerOf(focused, o));
    if (index >= 0) list.selected = index;
  }
}

/**
 * Adds the nearest-visible focus entry to the `scroll` extension (put it after `scroll`): after the
 * pointer scrolled a list, a key that enters it focuses what shows there instead of scrolling back to
 * the item the list remembered. Without it, the remembered item is focused and scrolled to where keys
 * rest it. Either way, a key goes on from the focused item even when the pointer scrolled it away.
 */
export const nearestVisible: HostAdapterExtension = (adapter) => {
  setKeyEntry(enterNearest);
  return adapter;
};
