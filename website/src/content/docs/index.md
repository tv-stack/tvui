---
title: Introduction
description: What tvui-kit is and how its two packages fit together.
group: Guide
order: 0
---

tvui-kit is a UI component library for TV apps, written with Solid 2. Every component is designed for remote-control navigation: focus moves with the D-pad and Enter activates. The components do not depend on one TV UI library: they are built from a few host components that an **adapter** draws. `@tvui-kit/adapter-solidtv` runs them on [@solidtv/solid](https://www.npmjs.com/package/@solidtv/solid) and @solidtv/renderer; see [Adapters](/docs/adapters).

## Packages

| Package | What it gives you |
| --- | --- |
| `@tvui-kit/component` | The complete styled UI system. |
| `@tvui-kit/base` | Unstyled behavior, state and infrastructure for apps that build their own design system, and the host components and adapter contract. |
| `@tvui-kit/core` | Theme token types, easing and color helpers, toggle and list logic, accessibility labels. Plain TypeScript, no dependencies. |
| `@tvui-kit/adapter-solidtv` | Draws everything with @solidtv/solid and @solidtv/renderer. |

`@tvui-kit/component` depends on `@tvui-kit/base`, which depends on `@tvui-kit/core`. None of them depends on a TV UI library: only an adapter does.

## Components

| `@tvui-kit/base` | `@tvui-kit/component` |
| --- | --- |
| [Host components](/base/host): `Box`, `Text`, `Focusable` | re-exported |
| [Theme](/base/theme): token types, `ThemeProvider`, `useTheme` | [Theme](/components/theme): `darkTheme`, `lightTheme` |
| [Button](/base/button): focusable, Enter to press | [Button](/components/button): variants and sizes |
| [Toggle](/base/toggle): pressed state, `createToggle` | [Switch](/components/switch) and [Checkbox](/components/checkbox) |
| [List](/base/list): list navigation, `VirtualList` | [List](/components/list): themed spacing |
| [Pointer](/base/pointer): `usePointer` | re-exported |
