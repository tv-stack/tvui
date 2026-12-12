// Going back to a screen puts the focus back where it was: the second card of the third rail, not
// the screen's first control. Each screen is mounted again when it is shown, so what is kept is the
// way to the focused node from the screen's root (the index of each node in its parent), per
// history entry. Opening a screen anew (push, a section) forgets what its entry held.
import { createEffect } from "solid-js";
import { activeElement, type ElementNode } from "@solidtv/solid";

const kept = new Map<string, number[]>();
const keyOf = (pathname: string, depth: number) => `${depth} ${pathname}`;

/** Forgets the focus kept for the screen at `url`, opened `depth` entries above the first. */
export function forgetFocus(url: string, depth: number) {
  kept.delete(keyOf(new URL(url, location.href).pathname, depth));
}

function pathTo(node: ElementNode, root: ElementNode): number[] | undefined {
  const path: number[] = [];
  for (let n: ElementNode | undefined = node; n !== root; n = n.parent) {
    if (!n?.parent) return undefined;
    path.unshift(n.parent.children.indexOf(n));
  }
  return path;
}

function nodeAt(root: ElementNode, path: number[]): ElementNode | undefined {
  let n: ElementNode | undefined = root;
  for (const i of path) n = n?.children[i] as ElementNode | undefined;
  return n;
}

/** The last node of the way that exists, and whether the way ends there. */
function reach(root: ElementNode, path: number[]): ElementNode {
  let n = root;
  for (const i of path) {
    const next = n.children[i] as ElementNode | undefined;
    if (!next) break;
    n = next;
  }
  return n;
}

/**
 * Keeps the focus of the screens under `root` for each history entry (`entry()` names the current
 * one), and gives it back when an entry that kept one is shown again. A screen whose content comes
 * later (a grid after its loading state) gets it once that content is there, for up to two
 * seconds; a key pressed meanwhile cancels it. A grid that makes only the rows near the view keeps
 * a stand-in where a far row is: the way leads to it first, it takes the focus and the grid makes the
 * row, and the focus then goes on to the card.
 */
export function useFocusMemory(root: () => ElementNode | undefined, entry: () => { pathname: string; depth: number }) {
  let pending: (() => void) | undefined;
  createEffect(activeElement, (node) => {
    const r = root();
    const path = node && r && pathTo(node, r);
    if (path) kept.set(keyOf(entry().pathname, entry().depth), path);
  });
  createEffect(
    () => keyOf(entry().pathname, entry().depth),
    (key) => {
      pending?.();
      const path = kept.get(key);
      if (!path) return;
      const until = Date.now() + 2000;
      let timer: ReturnType<typeof setTimeout>;
      let entered = false;
      const stop = () => {
        clearTimeout(timer);
        removeEventListener("keydown", stop, true);
        pending = undefined;
      };
      const attempt = () => {
        const r = root();
        const node = r && nodeAt(r, path);
        if (node && typeof node.onEnter === "function") {
          stop();
          if (activeElement() !== node) node.setFocus();
          return;
        }
        // The way stops at a focusable with nothing under it: a grid's stand-in for a row it has not made.
        const near = r && !entered ? reach(r, path) : undefined;
        if (near && near !== r && typeof near.onEnter === "function" && near.children.length === 0) {
          entered = true;
          near.setFocus();
        }
        if (Date.now() < until) timer = setTimeout(attempt, 50);
        else stop();
      };
      pending = stop;
      addEventListener("keydown", stop, true);
      timer = setTimeout(attempt, 0);
    },
  );
}
