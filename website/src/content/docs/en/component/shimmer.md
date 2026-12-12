---
title: Shimmer
description: Styled loading text with a highlight that sweeps across it.
group: Component
order: 29
---

`Shimmer` is styled loading text: the theme's type in the muted color, swept by a band in the foreground color. Use it for short activity labels such as "Thinking…" or "Generating subtitles…". It is built on the base [Shimmer](/base/shimmer).

## Import

```tsx
import { Shimmer } from "@tvui-kit/component";
```

## Usage

<tv-preview name="component/shimmer/usage"></tv-preview>

```tsx
<Shimmer>Thinking…</Shimmer>;
```

### Sizes

<tv-preview name="component/shimmer/sizes"></tv-preview>

```tsx
<Shimmer size="sm">Indexing files…</Shimmer>
<Shimmer size="md">Generating subtitles…</Shimmer>
<Shimmer size="lg">Preparing your recap…</Shimmer>
```

### Options

<tv-preview name="component/shimmer/options"></tv-preview>

```tsx
<Shimmer highlightColor="#3b82f6ff">Syncing with your phone…</Shimmer>
<Shimmer reverse period={3000} spread={0.5}>
  Right to left, broad and slow…
</Shimmer>
<Shimmer once>Swept once, then still</Shimmer>
```

### An assistant that answers

Show the shimmer while the answer is generated, then replace it with the answer. Press OK on "Ask again":

<tv-preview name="component/shimmer/assistant"></tv-preview>

```tsx
<Show
  when={answer()}
  fallback={<Shimmer speak>Looking for something like Dune…</Shimmer>}
>
  <Text fontSize={30} lineHeight={40} width={900}>
    {answer()}
  </Text>
</Show>;
```

## Props

Every [base Shimmer](/base/shimmer#props) prop except `fontFamily`, `fontSize` and `lineHeight`, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `string` | required | The text. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Type size from the theme. |
| `color` | `Color` | `colors.mutedForeground` | Text color. |
| `highlightColor` | `Color` | `colors.foreground` | Band color. Check its contrast in both themes. |
| `period` | `number` | `2000` | One sweep, in milliseconds. |
| `spread`, `spreadPx` | `number` | `0.3` | Half the band's width: a share of the text's width, or pixels. |
| `reverse` | `boolean` | `false` | Right to left. |
| `once` | `boolean` | `false` | One sweep, then still. |
| `width`, `maxLines` | `number` | | Wraps the text. |
| `speak` | `boolean` | `false` | Speaks the text when it appears. |
| `animated` | `boolean` | `true` | `false` leaves plain text. |

## States

| State | Look |
| --- | --- |
| running | `colors.mutedForeground` text crossed by a `colors.foreground` band. |
| reduced motion, `animated={false}`, after `once` | Plain `colors.mutedForeground` text. |

## Focus and remote keys

A shimmer takes no focus. Put Cancel or Retry in a [Button](/components/button) beside it.

## Mouse and pointer

No pointer handling: hover and clicks pass through.

## Accessibility

The text carries the message; `speak` reads it when it appears. Replace the shimmer with the result as soon as the work ends, and announce it. It stays as plain text while motion is reduced.

## Adapters

Works on every adapter: text, clips and the shared loop clock. It measures its text with the adapter's `measureText`.

## Theme tokens

`colors.mutedForeground`, `foreground`; `typography.fontFamily`, `sm`, `md`, `lg`; `motion.reduced`.
