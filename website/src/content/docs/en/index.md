---
title: Introduction
description: What tv-ui is and how its two packages fit together.
group: Guide
order: 0
---

tv-ui is a UI component library for TV apps, written with Solid 2. Every component is designed for remote-control navigation: focus moves with the D-pad and Enter activates. The components do not depend on one TV UI library: they are built from a few host components that an **adapter** draws. `@tv-ui/adapter-solidtv` runs them on [@solidtv/solid](https://www.npmjs.com/package/@solidtv/solid) and @solidtv/renderer; see [Adapters](/docs/adapters).

## Packages

| Package | What it gives you |
| --- | --- |
| `@tv-ui/component` | The complete styled UI system. |
| `@tv-ui/base` | Unstyled behavior, state and infrastructure for apps that build their own design system, and the host components and adapter contract. |
| `@tv-ui/core` | Theme token types, easing and color helpers, toggle and list logic, accessibility labels. Plain TypeScript, no dependencies. |
| `@tv-ui/adapter-solidtv` | Draws everything with @solidtv/solid and @solidtv/renderer. |

`@tv-ui/component` depends on `@tv-ui/base`, which depends on `@tv-ui/core`. None of them depends on a TV UI library: only an adapter does.

## Components

| `@tv-ui/base` | `@tv-ui/component` |
| --- | --- |
| [Host components](/base/host): `Box`, `Text`, `Focusable` | re-exported |
| [Theme](/base/theme): token types, `ThemeProvider`, `useTheme` | [Theme](/components/theme): `darkTheme`, `lightTheme` |
| [Button](/base/button): focusable, Enter to press | [Button](/components/button): variants and sizes |
| [Toggle](/base/toggle): pressed state, `createToggle` | [Switch](/components/switch) and [Checkbox](/components/checkbox) |
| [List](/base/list): list navigation, `VirtualList` | [List](/components/list): themed spacing |
| [Pointer](/base/pointer): `usePointer` | re-exported |
