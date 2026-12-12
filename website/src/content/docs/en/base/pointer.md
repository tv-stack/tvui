---
title: Pointer
description: Turn on mouse, Magic Remote and touch input for every component.
group: Base
order: 14
---

`usePointer` turns on pointer input for the whole app: an LG Magic Remote, a desktop mouse, a trackpad or touch. The adapter supplies it: `@tvui-kit/adapter-solidtv` runs @solidtv/solid's `useMouse`, which hit-tests the node tree, and every tvui component is built to work with it. The remote keeps working exactly as before; the pointer is another way to move the same focus.

## Import

```tsx
import { usePointer } from "@tvui-kit/base";
// or, with the styled kit:
import { usePointer } from "@tvui-kit/component";
```

## Usage

Call it once, near the root of the app. With `@tvui-kit/adapter-solidtv`, call it after @solidtv/solid's `useFocusManager`:

```tsx
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { useFocusManager } from "@solidtv/solid/primitives";
import { usePointer } from "@tvui-kit/component";

const { render } = createRenderer();

render(() => {
  useFocusManager();
  usePointer();
  return <Home />;
});
```

Turn it on and off at runtime, for example from a setting:

```tsx
const [pointerOn, setPointerOn] = createSignal(true);

usePointer({ enabled: pointerOn });
```

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean \| () => boolean` | `true` | `false` turns the pointer off for the whole app. An accessor turns it on and off as it changes; while it is off no pointer listener is attached. |
| `root` | `HostNode` | the app's root node | The node whose subtree the pointer hit-tests, from a `ref` (an `ElementNode` under adapter-solidtv). |
| `throttle` | `number` | `100` | While the pointer moves, at most one hover per this many milliseconds. |
| `respectClipping` | `boolean` | `false` | Hit-test children drawn outside their parent's bounds. Only a box with `clip` cuts its subtree off. |

## What the pointer does

- **Hover** moves focus to the focusable component under the pointer: the same focus the remote moves, with the same `$focus` style and announcement. Focus and hover never disagree. In a [List](/base/list), hovering an item also makes it the list's `selected` item.
- **Click** presses the component under the pointer, through the same path as Enter: a [Button](/base/button) calls `onPress`, a [Toggle](/base/toggle), [Switch](/components/switch) or [Checkbox](/components/checkbox) flips. A tap on a touch screen is a click.
- **Press and drag** go to a component that takes them, such as an [Input](/base/input#touch-and-selection): a drag selects text, a tap edits, a long press selects a word. Anywhere else a swipe scrolls the page as usual.
- **Wheel** sends arrow keys to whatever has focus, so it scrolls a list exactly as the remote does. Wheel down and up are Down and Up; a sideways wheel or trackpad swipe is Right and Left. Wheel events within 250 ms come to one step. A list with a [Scroll Bar](/base/scroll-bar) (and the adapter's `scroll`) takes the wheel over it first and scrolls by pixels instead.
- **Disabled** components are not hit by the pointer: hovering one leaves focus where it was, and clicking one does nothing.
- A node with `alpha` 0 is not hit either.

## Turning it off

- **App-wide:** do not call `usePointer`, or pass `enabled: false` (or an accessor that returns `false`).
- **Per component:** there is no per-component switch. Hover focuses any focusable component under the pointer; a component leaves the pointer's reach only when it is disabled.

## Adapters

`usePointer` calls the adapter's `usePointer`. Under `@tvui-kit/adapter-solidtv` it is @solidtv/solid's `useMouse` plus a sideways wheel as Left and Right, and a layer that follows mouse and touch presses for a `Focusable` with `onPointerDown`; it needs `useFocusManager` running. The test adapter records the options and does nothing else.

## Accessibility

The pointer changes nothing for the announcer: hovering a component focuses it, and focus is what is announced.

## Theme tokens

None. Hover shows the focus style, so the `focus` tokens of the [theme](/components/theme) style hover too.
