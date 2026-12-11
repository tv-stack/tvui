---
title: Upgrading
description: Move an app from tvui-kit on @solidtv/solid to tvui-kit with adapters.
group: Guide
order: 3
---

Earlier versions of tvui-kit were built directly on @solidtv/solid. Now the kit draws through an [adapter](/docs/adapters). An app that used @solidtv/solid keeps working with `@tvui-kit/adapter-solidtv` after these changes.

## Install the adapter

```sh
pnpm add @tvui-kit/adapter-solidtv @solidtv/renderer
```

## Render through the adapter

Import `createRenderer` from the adapter instead of @solidtv/solid. It takes the same arguments and returns the same result:

```diff
- import { createRenderer } from "@solidtv/solid";
+ import { createRenderer } from "@tvui-kit/adapter-solidtv";
```

If you keep @solidtv/solid's `createRenderer`, wrap the app in `<HostProvider adapter={solidtv}>` instead; see [Getting started](/docs/getting-started#set-up-the-adapter). Keep `"jsxImportSource": "@solidtv/solid"` for your app's own JSX.

## Virtual lists

`VirtualRow` and `VirtualColumn` are no longer re-exported. Use `VirtualList` with an `orientation`, as with `List`:

```diff
- <VirtualColumn each={items()} displaySize={5}>
+ <VirtualList orientation="vertical" each={items()} displaySize={5}>
```

See [List](/base/list).

## List callbacks

The portable callback is `onSelectedChange`, which receives the new index. @solidtv/solid's `onSelectedChanged` still runs with this adapter, but only `onSelectedChange` runs on every adapter:

```diff
- <List onSelectedChanged={(index) => setCurrent(index)}>
+ <List onSelectedChange={(index) => setCurrent(index)}>
```

## Easing

`motion.easing` in theme tokens, and `easing` in a transition, were any string the renderer understood. They are now an `Easing`: a named curve (`linear`, `ease`, `ease-in`, `ease-out`, `ease-in-out`) or a cubic-bezier as four numbers:

```diff
- motion: { duration: 150, easing: "cubic-bezier(0.2, 0, 0, 1)" },
+ motion: { duration: 150, easing: [0.2, 0, 0, 1] },
```

See [Theme](/base/theme#easing).

## Style names

Kit styles (theme `look` objects, component `style` props) use the portable names. @solidtv/solid's names still work with this adapter, but only the portable ones run on every adapter:

| @solidtv/solid | Portable |
| --- | --- |
| `display: "flex"`, `flexDirection` | `direction: "row"` or `"column"` |
| `justifyContent` | `justify` (`start`, `center`, `end`, `space-between`) |
| `alignItems` | `align` (`start`, `center`, `end`) |
| `flexGrow` | `grow` |
| `borderRadius` | `radius` |
| `clipping` | `clip` |

For your own layout, use [`Box` and `Text`](/base/host) instead of `<view>` and `<text>`.

## Refs and node props

A `ref` still gives the @solidtv/solid `ElementNode`. Every other @solidtv/solid node prop is still accepted on kit components through the adapter, but it is [not portable](/docs/adapters#library-only-props).

## Pointer

`usePointer` keeps its options. It now lives in `@tvui-kit/base` and calls the adapter, so it needs the adapter in place; see [Pointer](/base/pointer).
