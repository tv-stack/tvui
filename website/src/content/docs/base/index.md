---
title: Base
description: Unstyled behavior, state and infrastructure for apps that build their own design system.
group: Base
order: 0
---

`@tvui-kit/base` is the foundation of tvui-kit: the behavior of each control without any look. It gives you focus and remote-key handling, pressed state, accessibility announcements, Row and Column navigation with virtual lists, pointer input and the theme token types, all on [@solidtv/solid](https://www.npmjs.com/package/@solidtv/solid). Use it when your app owns its design system; for ready-made styled components, use [Components](/components).

## Install

```sh
pnpm add @tvui-kit/base @solidtv/solid solid-js
```

JSX must be compiled for the @solidtv/solid renderer; see [Getting started](/docs/getting-started).
