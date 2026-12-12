---
title: SettingsList
description: "Rows of settings: toggles, choices and links."
group: Block
order: 53
---

`SettingsList` is a vertical list of settings rows. Toggles are the kit [Switch](/components/switch); choices cycle through a few values with Enter or Left and Right; links open something else and can show a current value.

## Import

```tsx
import { SettingsList, type SettingsItem } from "@tvui-kit/block/settings-list";
```

## Usage

<tv-preview name="block/settings-list/usage"></tv-preview>

```tsx
<SettingsList
  autofocus
  items={[
    {
      kind: "toggle",
      id: "autoplay",
      label: "Autoplay",
      value: autoplay(),
      onChange: setAutoplay,
    },
    {
      kind: "choice",
      id: "quality",
      label: "Video quality",
      description: "Higher quality uses more data",
      options: ["Auto", "High", "Medium", "Low"],
      value: quality(),
      onChange: setQuality,
    },
    {
      kind: "link",
      id: "account",
      label: "Account",
      value: "alex@example.com",
      onPress: openAccount,
    },
  ]}
/>;
```

## Props

`SettingsList` takes the [List](/components/list) props except `children` and `orientation` (`autofocus`, `gap`, `height`…), plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly SettingsItem[]` | required | The rows, see below. |
| `onBack` | `() => void` | | Back or Escape on a row. |
| `width` | `number` | `1200` | |
| `scrollBar` | `ScrollBarFeature` | the app's default bar, with a `height` | A scroll bar over the list's right edge; give the list a `height` to scroll in (without one, the box is as tall as the rows, which scroll with the page), for the pointer: `scrollBar()` from [`@tvui-kit/component/scroll-bar`](/components/scroll-bar). Without it, a list with a `height` draws the default bar of the nearest [`ScrollBarProvider`](/components/scroll-bar). |

Every item has `id`, `label`, and optional `description` (not shown on toggles) and `disabled`:

| `kind` | Fields | Behavior |
| --- | --- | --- |
| `"toggle"` | `value: boolean`, `onChange(value)` | A [Switch](/components/switch): Enter flips it. |
| `"choice"` | `options: string[]`, `value`, `onChange(value)` | Enter and Right pick the next option, Left the previous; both wrap. |
| `"link"` | `value?`, `onPress()` | Enter calls `onPress`. |

`cycle(options, value, step)` gives the next (`1`) or previous (`-1`) option, as a choice row does.

## Focus and remote keys

- **Up / Down** move between rows; the list scrolls.
- **Enter** flips a toggle, steps a choice, or opens a link.
- **Left / Right** step a choice.
- **Back / Escape** call `onBack`.

## Mouse and pointer

With [`usePointer`](/base/pointer) running, hovering a row shows its hover look. A click focuses it, toggles a switch, steps a choice to its next value (as Enter does) and calls a link's `onPress`. The vertical wheel moves between rows. With a `scrollBar` and a `height`, the wheel scrolls the rows by pixels instead, and the bar's thumb drags them.

## Accessibility

A toggle announces as the Switch does ("Autoplay, on"); a choice its label, value and option count ("Video quality, Auto, 4 options"); a link its label and value.

## Theme tokens

`colors.surface`, `ring` (focus), `foreground`, `mutedForeground`; `typography.md`, `sm`; `spacing.xs`, `sm`, `md`; `radius.md`; `focus.ringWidth`; and the [Switch](/components/switch) tokens.
