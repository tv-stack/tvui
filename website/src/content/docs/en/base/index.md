---
title: Base
description: Unstyled behavior, state and infrastructure for apps that build their own design system.
group: Base
order: 0
---

`@tvui-kit/base` is the foundation of tvui-kit: the behavior of each control without any look. It gives you focus and remote-key handling, pressed state, accessibility announcements, list navigation with virtual lists, pointer input and the theme token types. It draws through the [host components](/base/host) (`Box`, `Text`, `Focusable`), which an [adapter](/docs/adapters) renders with a TV UI library, such as `@tvui-kit/adapter-solidtv` for [@solidtv/solid](https://www.npmjs.com/package/@solidtv/solid). Use it when your app owns its design system; for ready-made styled components, use [Components](/components).

## Install

```sh
pnpm add @tvui-kit/base solid-js
```

That is all the kit needs. To draw, the app adds an [adapter](/docs/adapters) and sets it up at the root; see [Getting started](/docs/getting-started).
