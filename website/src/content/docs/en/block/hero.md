---
title: HeroBanner
description: The featured title at the top of a screen, with its actions.
group: Block
order: 43
---

`HeroBanner` shows one featured title across the top of a screen: a full-bleed backdrop under a scrim, an eyebrow line, a big title, a line of facts, a short description and a row of actions (usually [Buttons](/components/button)).

## Import

```tsx
import { HeroBanner, metaLine } from "@tvui-kit/block/hero";
```

## Usage

<tv-preview name="block/hero/usage"></tv-preview>

```tsx
<HeroBanner
  autofocus
  eyebrow="New season"
  title="The Glass Orchard"
  meta={["2025", "TV-14", "3 seasons", "Drama"]}
  description="Three siblings inherit a failing orchard."
  image={backdropUrl}
  actions={
    <>
      <Button onPress={play}>Play</Button>
      <Button variant="secondary" onPress={openDetails}>
        More info
      </Button>
    </>
  }
/>;
```

`metaLine(facts)` joins facts the way the banner does, leaving out empty ones: `metaLine(["2024", undefined, "PG"])` is `"2024 · PG"`.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | required | The big title (up to two lines). |
| `image` | `string` | | Backdrop URL (16:9). |
| `eyebrow` | `string` | | A short line above the title, drawn in capitals. |
| `meta` | `readonly string[]` | | Facts in one line, joined by " · ". |
| `description` | `string` | | Up to three lines. |
| `actions` | `Element` | | The buttons, laid out in a horizontal `List`. |
| `autofocus` | `boolean` | `false` | The actions take focus when the banner mounts. |
| `width` | `number` | the stage's width | `useViewport()`: 1920 on a TV, the window's on a desktop app that grows its stage. |
| `height` | `number` | `640` | |
| `contentWidth` | `number` | `960`, or the banner's width less its insets when narrower | Width of the text column. On a narrow stage (a phone's), it shrinks to fit. |

## Focus and remote keys

- The actions are a horizontal [List](/components/list): **Left / Right** move between them, **Enter** presses one.
- Put the banner and the rails below it in a vertical `List`: **Down** goes from the actions to the first rail, **Up** back.
- The rest of the banner is not focusable.

## Mouse and pointer

With [`usePointer`](/base/pointer) running, hovering an action shows its hover look and a click focuses and presses it. The banner itself takes no pointer input.

## Accessibility

Each action announces its own label. The banner's text is drawn, not announced: give the main action a label that names the title when it helps, such as `label="Play The Glass Orchard"`.

## Theme tokens

`colors.background` (scrims: twelve stepped bands of 7% on the left and 6.5% at the bottom, as the host components have no gradient), `surface` (backdrop placeholder), `foreground`, `mutedForeground`; `typography.lg` (the title, ×1.6), `md`, `sm`; `spacing.xl` (insets), `sm`.
