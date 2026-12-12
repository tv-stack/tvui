---
title: Components
description: The complete styled UI system for TV apps, built on Base.
group: Component
order: 0
---

`@tvui-kit/component` is the styled kit: every control with a complete TV look, from the theme's colors, type scale, spacing, focus ring and motion. It ships a dark and a light theme and is built on [Base](/base), which it installs with it. Like Base, it draws through an [adapter](/docs/adapters), so the same components run on any TV UI library that has one. Use it to get ready-to-use components; to build your own look instead, use Base alone.

## Install

```sh
pnpm add @tvui-kit/component solid-js
```

That is all the kit needs. To draw, the app adds an [adapter](/docs/adapters) and sets it up at the root; see [Getting started](/docs/getting-started).
