---
title: Getting started
description: Install the packages and their peer dependencies.
group: Guide
order: 1
---

## Requirements

Both packages are ESM-only and list these peer dependencies:

- `solid-js` ^2.0.5
- `@solidtv/solid` ^2.0.0-1

## Install the styled kit

```sh
pnpm add @tvui-kit/component @solidtv/solid solid-js
```

`@tvui-kit/component` brings `@tvui-kit/base` with it.

## Install only the foundation

If your app owns its components and visual style, install the base package alone:

```sh
pnpm add @tvui-kit/base @solidtv/solid solid-js
```

## Compile JSX for the TV renderer

`@solidtv/solid` is a custom (universal) Solid renderer, so JSX must be compiled in universal mode with `@solidtv/solid` as the module name. In TypeScript, point JSX types at it:

```json
{
  "compilerOptions": {
    "jsx": "preserve",
    "jsxImportSource": "@solidtv/solid"
  }
}
```

## A first screen

```tsx
import { createRenderer } from "@solidtv/solid";
import { Button, List, Switch } from "@tvui-kit/component";

const { render } = createRenderer();

render(() => (
  <List orientation="vertical" autofocus x={160} y={120}>
    <List>
      <Button onPress={() => console.log("play")}>Play</Button>
      <Button variant="secondary">Add to list</Button>
    </List>
    <Switch label="Autoplay" defaultPressed />
  </List>
));
```

Components use `darkTheme` until you wrap the app in a `ThemeProvider`; see [Theme](/docs/component/theme).

## Mouse and pointer

On TVs with a pointer (the LG Magic Remote) or in a desktop browser, call [`usePointer`](/docs/base/pointer) once at the root. Hovering a component then focuses it, a click presses it, and the wheel scrolls lists as the arrow keys do:

```tsx
import { useFocusManager } from "@solidtv/solid/primitives";
import { usePointer } from "@tvui-kit/component";

render(() => {
  useFocusManager();
  usePointer();
  return <App />;
});
```
