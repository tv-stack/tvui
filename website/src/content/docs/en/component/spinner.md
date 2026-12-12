---
title: Spinner
description: A styled busy indicator, alone or with a label.
group: Component
order: 27
---

`Spinner` is a styled busy indicator for waits of unknown length: dots in the foreground color that chase each other around a ring, with an optional label beside or below. It is built on the base [Spinner](/base/spinner).

## Import

```tsx
import { Spinner } from "@tvui-kit/component";
```

## Usage

<tv-preview name="component/spinner/usage"></tv-preview>

```tsx
<Spinner label="Loading channels" speak />;
```

### Sizes

`sm` 32, `md` 48 (default) and `lg` 80 pixels, or a number:

<tv-preview name="component/spinner/sizes"></tv-preview>

```tsx
<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />
<Spinner size={120} />
```

### Shapes and colors

<tv-preview name="component/spinner/shapes"></tv-preview>

```tsx
<Spinner />
<Spinner shape="dots" size="sm" />
<Spinner color="#3b82f6ff" count={12} />
```

### Label placement

The label shows after the spinner (`end`, the default), below it (`bottom`), or not at all (`none`: it is still spoken with `speak`):

<tv-preview name="component/spinner/placement"></tv-preview>

```tsx
<Spinner label="Loading" />
<Spinner size="lg" label="Preparing your profile" labelPlacement="bottom" />
```

### A screen that loads

A large spinner in the middle of a screen, spoken when it appears. When the content arrives, focus goes to it. Press OK on "Load again" to see it again:

<tv-preview name="component/spinner/screen"></tv-preview>

```tsx
<Show
  when={!loading()}
  fallback={
    <Spinner
      size="lg"
      label="Loading your library"
      labelPlacement="bottom"
      speak
    />
  }
>
  <Library autofocus />
</Show>;
```

## Props

Every [base Spinner](/base/spinner#props) prop except `size`, `dot`, `color` and `style`, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"sm" \| "md" \| "lg" \| number` | `"md"` | 32, 48 or 80 pixels, or a size. |
| `color` | `Color` | `colors.foreground` | Dot color. |
| `label` | `string` | | What is loading: shown, and spoken with `speak`. |
| `labelPlacement` | `"end" \| "bottom" \| "none"` | `"end"` | Where the label shows. |
| `speak` | `boolean` | `false` | Speaks `label` when the spinner appears. |
| `shape` | `"ring" \| "dots"` | `"ring"` | A ring of dots, or a row of three. |
| `count` | `number` | 8 (ring), 3 (row) | How many dots. |
| `period` | `number` | `1000` | One cycle, in milliseconds. |
| `animated` | `boolean` | `true` | `false` holds it still. |

## States

| State | Look |
| --- | --- |
| running | The lead dot in `color` at full opacity, the others fading behind it. |
| reduced motion | All dots pulse together. |
| `animated={false}` | Still. |

## Focus and remote keys

A spinner takes no focus. Keep focus on Cancel or Back while it shows, and move it to the content when the content arrives.

## Mouse and pointer

No pointer handling: hover and clicks pass through.

## Accessibility

- `label` with `speak` is spoken once, when the spinner appears; with `labelPlacement="none"` the label is spoken but not shown.
- Announce the end of the wait, or move focus to what arrived.
- The dots pulse in place while motion is reduced.

## Adapters

Works on every adapter: boxes and opacity only. The loop runs on the adapter's frame clock when it has one (`motion` from `@tvui-kit/adapter-solidtv/motion`).

## Theme tokens

`colors.foreground`, `mutedForeground` (the label); `typography.fontFamily`, `sm` (`md` from 80 pixels); `spacing.sm`; `motion.reduced`.
