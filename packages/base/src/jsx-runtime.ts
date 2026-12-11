// The JSX runtime of tvui-kit's renderer-agnostic packages. Their JSX only ever names components
// (never intrinsic elements such as <view>), so Solid's universal compiler emits calls to these
// three functions alone, and none of them depends on a renderer: one build runs under any adapter.
// A file that uses an intrinsic element imports createElement from here and fails to build, and its
// JSX type check fails first: IntrinsicElements below is empty.
import { createComponent, createMemo, getOwner, merge, type Element as SolidElement } from "solid-js";

export { createComponent, merge as mergeProps };

/** What Solid's universal renderers pass as `memo`: a synchronous memo under an owner, else the function itself. */
export function memo<T>(fn: () => T): () => T {
  return getOwner() ? (createMemo(() => fn(), { sync: true } as Parameters<typeof createMemo>[1]) as () => T) : fn;
}

export declare namespace JSX {
  /** What a JSX expression evaluates to. */
  type Element = SolidElement;
  /** Components only: an adapter's host components draw, kit code composes them. */
  type ElementType = ((props: any) => Element) | (new (props: any) => object);
  interface ElementChildrenAttribute {
    children: object;
  }
  interface IntrinsicAttributes {
    ref?: unknown;
  }
  // Deliberately empty: <view>, <text> and other renderer elements are an adapter's business.
  interface IntrinsicElements {}
}
