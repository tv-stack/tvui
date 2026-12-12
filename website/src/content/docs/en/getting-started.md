---
title: Getting started
description: Install the kit and an adapter, and render a first screen.
group: Guide
order: 1
---

## Requirements

The packages are ESM-only. The kit (`@tvui-kit/component`, `@tvui-kit/base`, `@tvui-kit/block`) lists one peer dependency, `solid-js` ^2.0.5, and depends on no TV UI library. Drawing needs an [adapter](/docs/adapters), which brings its own library.

## Install the styled kit

```sh
pnpm add @tvui-kit/component solid-js
```

`@tvui-kit/component` brings `@tvui-kit/base` and `@tvui-kit/core` with it.

## Install only the foundation

If your app owns its components and visual style, install the base package alone:

```sh
pnpm add @tvui-kit/base solid-js
```

## Add an adapter

The adapter available today is `@tvui-kit/adapter-solidtv`. It draws with @solidtv/solid and @solidtv/renderer, which it lists as peers (`@solidtv/solid` ^2.0.0-1, `@solidtv/renderer` ^2.1.0), so install them with it:

```sh
pnpm add @tvui-kit/adapter-solidtv @solidtv/solid@^2.0.0-1 @solidtv/renderer
```

The version of `@solidtv/solid` is written out because its `latest` tag is still the 1.x line, built for Solid 1; the 2.x line the adapter needs is a prerelease that `pnpm add @solidtv/solid` alone does not pick.

## Compile JSX for the TV renderer

Your app's JSX is compiled for the adapter's renderer. For `@tvui-kit/adapter-solidtv` that is @solidtv/solid, a custom (universal) Solid renderer: compile JSX in universal mode with `@solidtv/solid` as the module name, and point the JSX types at it:

```json
{
  "compilerOptions": {
    "jsx": "preserve",
    "jsxImportSource": "@solidtv/solid"
  }
}
```

The tvui-kit packages ship compiled for any adapter, so they need no setting of their own.

## Set up the adapter

`createRenderer` from `@tvui-kit/adapter-solidtv` is @solidtv/solid's `createRenderer`, with the same arguments and result, except that `render` puts the solidtv adapter around the app. Every tvui-kit component inside it draws with @solidtv/solid:

```tsx
import { useFocusManager } from "@solidtv/solid/primitives";
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Button, List, Switch } from "@tvui-kit/component";

const { render } = createRenderer();

render(() => {
  useFocusManager();
  return (
    <List orientation="vertical" autofocus x={160} y={120}>
      <List>
        <Button onPress={() => console.log("play")}>Play</Button>
        <Button variant="secondary">Add to list</Button>
      </List>
      <Switch label="Autoplay" defaultPressed />
    </List>
  );
});
```

`useFocusManager` is @solidtv/solid's: it sends the remote's keys to the focused component. Rounded corners and borders draw through @solidtv/solid's default shaders: register them at startup with `registerDefaultShaders` from `@solidtv/solid/shaders`. Fonts load with @solidtv/solid's `loadFonts`.

To keep @solidtv/solid's own `createRenderer`, wrap the app in `HostProvider` instead:

```tsx
import { createRenderer } from "@solidtv/solid";
import { HostProvider } from "@tvui-kit/component";
import { solidtv } from "@tvui-kit/adapter-solidtv";

const { render } = createRenderer();

render(() => (
  <HostProvider adapter={solidtv}>
    <App />
  </HostProvider>
));
```

Without an adapter, the first kit component throws `tvui-kit: no adapter`.

Components use `darkTheme` until you wrap the app in a `ThemeProvider`; see [Theme](/components/theme).

## Lay out with host components

For your own layout, use the kit's [host components](/base/host) (`Box`, `Text`) rather than the renderer's elements: they run on every adapter.

```tsx
import { Box, Text } from "@tvui-kit/component";

<Box direction="column" gap={16}>
  <Text fontSize={40}>Continue watching</Text>
  <List>{/* … */}</List>
</Box>;
```

## Mouse and pointer

On TVs with a pointer (the LG Magic Remote) or in a desktop browser, call [`usePointer`](/base/pointer) once at the root. Hovering a component then shows its hover look (the focus stays put), a click focuses and presses it, and the wheel scrolls lists as the arrow keys do:

```tsx
import { useFocusManager } from "@solidtv/solid/primitives";
import { usePointer } from "@tvui-kit/component";

render(() => {
  useFocusManager();
  usePointer();
  return <App />;
});
```

On a phone or a tablet, a tap is a click. For swipes that scroll lists and taps that show no hover look, add the adapter's `touch` extension: see [Touch: phones and tablets](/components/scroll-bar#touch-phones-and-tablets).

## Upgrading

If you used tvui-kit before adapters existed, see [Upgrading](/docs/upgrading).
