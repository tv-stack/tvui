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
| [Theme](/base/theme): token types, `ThemeProvider`, `useTheme` | [Theme](/components/theme): `darkTheme`, `lightTheme` |
| [Button](/base/button): focusable, Enter to press | [Button](/components/button): variants and sizes |
| [Toggle](/base/toggle): pressed state, `createToggle` | [Switch](/components/switch) and [Checkbox](/components/checkbox) |
| [List](/base/list): Row or Column navigation, virtual lists | [List](/components/list): themed spacing |
