---
title: Introduction
description: What tvui-kit is and how its two packages fit together.
group: Guide
order: 0
---

tvui-kit is a UI component library for TV apps. It is built on [@solidtv/solid](https://www.npmjs.com/package/@solidtv/solid) and Solid 2, and every component is designed for remote-control navigation: focus moves with the D-pad and Enter activates.

## Packages

| Package | What it gives you |
| --- | --- |
| `@tvui-kit/component` | The complete styled UI system. |
| `@tvui-kit/base` | Unstyled behavior, state and infrastructure for apps that build their own design system. |

`@tvui-kit/component` depends on `@tvui-kit/base`. The reverse is never true.

## Components

| `@tvui-kit/base` | `@tvui-kit/component` |
| --- | --- |
| [Theme](/docs/base/theme): token types, `ThemeProvider`, `useTheme` | [Theme](/docs/component/theme): `darkTheme`, `lightTheme` |
| [Button](/docs/base/button): focusable, Enter to press | [Button](/docs/component/button): variants and sizes |
| [Toggle](/docs/base/toggle): pressed state, `createToggle` | [Switch](/docs/component/switch) and [Checkbox](/docs/component/checkbox) |
| [List](/docs/base/list): Row or Column navigation, virtual lists | [List](/docs/component/list): themed spacing |
