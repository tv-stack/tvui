---
title: Shimmer
description: Unstyled loading text with a highlight that sweeps across it.
group: Base
order: 19
---

`Shimmer` draws a line of text with a highlight that sweeps across it: "Thinking…", "Generating subtitles…". It shows that something is happening, not how far along it is. The text stays readable the whole time, and stays as plain text while motion is reduced. The band is made of clipped copies of the text in the highlight color, so it works on any renderer, with no shader.

## Import

```tsx
import { Shimmer } from "@tvui-kit/base";
```

## Usage

<tv-preview name="base/shimmer/usage"></tv-preview>

```tsx
<Shimmer
  fontSize={40}
  lineHeight={52}
  color="#a3a3a3ff"
  highlightColor="#fafafaff"
>
  Thinking…
</Shimmer>;
```

### Options

`spread` sets half the band's width as a share of the text's width (default 0.3); `spreadPx` sets it in pixels, so labels of different lengths share one band. `reverse` sweeps from right to left, `period` sets one sweep (default 2 seconds), and `once` sweeps a single time. With `width` the text wraps and the band crosses every line. `animated={false}` leaves plain text:

<tv-preview name="base/shimmer/options"></tv-preview>

```tsx
<Shimmer fontSize={30} color="#a3a3a3ff" spread={0.15}>
  Narrow band: indexing your library…
</Shimmer>
<Shimmer fontSize={30} color="#a3a3a3ff" spreadPx={60} reverse period={3000}>
  Right to left, slower: syncing watch history…
</Shimmer>
<Shimmer
  fontSize={30}
  lineHeight={40}
  width={700}
  color="#a3a3a3ff"
  highlightColor="#3b82f6ff"
>
  A wrapped label in the accent color: generating subtitles for this episode…
</Shimmer>
<Shimmer fontSize={30} color="#a3a3a3ff" animated={false}>
  Still: animated is false
</Shimmer>
```

Replace the shimmer with the real content (or an error) as soon as the work ends: never leave it running.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `string` | required | The text. Keep it meaningful: it is what remains without motion. |
| `fontFamily`, `fontSize`, `lineHeight` | `string`, `number`, `number` | the adapter's | The type. `lineHeight` defaults to 1.3 × `fontSize`. |
| `color` | `Color` | the adapter's | Text color. |
| `highlightColor` | `Color` | `"#ffffffff"` | The band's color. |
| `width` | `number` | the text's width | Wraps the text at this width. |
| `maxLines` | `number` | | With `width`, at most this many lines. |
| `x`, `y`, `alpha` | `number` | | Place and opacity. |
| `period` | `number` | `2000` | One sweep, in milliseconds. |
| `spread` | `number` | `0.3` | Half the band's width, as a share of the text's width (0.05 to 1). |
| `spreadPx` | `number` | | Half the band's width in pixels; wins over `spread`. |
| `reverse` | `boolean` | `false` | Sweeps from right to left. |
| `once` | `boolean` | `false` | Sweeps once, then the text stays still. |
| `animated` | `boolean` | `true` | `false` leaves plain text. |
| `speak` | `boolean` | `false` | Speaks the text when it appears. |

## States

| State | Look |
| --- | --- |
| running | The band, more opaque towards its middle, crosses the text once per `period`. |
| after `once` | Plain text. |
| reduced motion, `animated={false}` | Plain text, no band. |

## Focus and remote keys

A shimmer takes no focus and handles no keys. Put Cancel or Retry in a [Button](/base/button) beside it.

## Mouse and pointer

No pointer handling: hover and clicks pass through.

## Accessibility

- The text is the message: `speak` reads it when it appears. Do not rely on the band, its color or its direction to say anything.
- When the work ends, show and announce the result.
- While motion is reduced (the platform's setting through the adapter, or the theme's `motion.reduced`), it is plain text.

## Adapters

Works on every adapter: text, boxes with clips, and the shared loop clock (see [Host components](/base/host#motion)). It measures the text with the adapter's `measureText` to size the band.

## Theme tokens

None. The [styled Shimmer](/components/shimmer) takes its type and colors from the theme.
