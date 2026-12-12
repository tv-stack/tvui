---
title: Image
description: An unstyled image with fitting, load states, a placeholder and a fallback.
group: Base
order: 40
---

`Image` draws a picture in a box of the size you give it and tracks its loading: `placeholder` shows while it loads, `fallback` when there is no source or it fails, and the picture can fade in when it arrives. It adds sizing from an aspect ratio or from the picture itself. The look (the box's color, the corners, what the placeholder and fallback draw) is yours. It draws through the adapter's optional [`Image` host component](/base/host#image).

## Import

```tsx
import { Image } from "@tvui-kit/base";
```

The adapter must draw images; under `@tvui-kit/adapter-solidtv`, add its opt-in `image` module:

```tsx
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { image } from "@tvui-kit/adapter-solidtv/image";

const { render } = createRendererWith([image]);
```

## Usage

<tv-preview name="base/image/usage"></tv-preview>

```tsx
<Image
  src="/images/desert-wide.jpg"
  width={640}
  height={360}
  radius={16}
  color="#262626ff"
/>;
```

`color` fills the box behind the picture; `radius` rounds the picture's own corners.

### Loading and failure

`placeholder` is drawn over the box while the picture loads, `fallback` when there is no `src`, it fails, or the adapter draws no images. `fadeIn` fades the picture in; `onStatusChange` reports each status:

<tv-preview name="base/image/states"></tv-preview>

```tsx
const [status, setStatus] = createSignal<ImageStatus>("loading");

<Box direction="row" gap={40} align="center">
  <Image
    src="/images/forest-wide.jpg"
    width={480}
    height={270}
    color="#262626ff"
    fadeIn={{ duration: 400 }}
    onStatusChange={setStatus}
    placeholder={
      <Text x={24} y={24}>
        Loading…
      </Text>
    }
  />
  <Image
    src="/images/missing.jpg"
    width={480}
    height={270}
    color="#262626ff"
    fallback={
      <Text x={24} y={24}>
        No picture
      </Text>
    }
  />
  <Text>{`First: ${status()}`}</Text>
</Box>;
```

### Fit

<tv-preview name="base/image/fit"></tv-preview>

```tsx
<Box direction="row" gap={40}>
  <Image src="/images/panorama.jpg" fit="cover" width={360} height={360} />
  <Image src="/images/panorama.jpg" fit="contain" width={360} height={360} />
  <Image src="/images/panorama.jpg" fit="fill" width={360} height={360} />
</Box>;
```

### A focusable poster

An image takes no focus; a [Button](/base/button) around it does, and carries the title as its label:

<tv-preview name="base/image/poster"></tv-preview>

```tsx
<List autofocus gap={32}>
  <For each={titles}>
    {(t) => (
      <Button
        label={t.title}
        width={240}
        height={360}
        style={{
          radius: 12,
          scale: 1,
          border: { width: 0, color: "#3b82f6ff" },
          $focus: { scale: 1.08, border: { width: 4, color: "#3b82f6ff" } },
        }}
        transition={{ scale: { duration: 200 } }}
      >
        <Image
          src={t.poster}
          alt={t.title}
          width={240}
          height={360}
          radius={12}
        />
      </Button>
    )}
  </For>
</List>;
```

## Props

Every [Box](/base/host#box) prop except `children`, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | | The picture's address: a URL, a path or a `data:` URL. |
| `fit` | `"cover" \| "contain" \| "fill"` | `"cover"` | Fill and crop, show it all, or stretch. |
| `svg` | `boolean` | `false` | The source is an SVG whose address does not end in `.svg`. |
| `aspectRatio` | `number` | | Width over height: the height from `width` before the picture arrives. |
| `tint` | `Color` | white | Multiplies the picture's colors. |
| `alt` | `string` | | What it shows, for your own labels and fallback. |
| `placeholder` | `Element` | | Drawn while it loads. |
| `fallback` | `Element` | | Drawn with no source, a failure, or no image support. |
| `fadeIn` | `Motion` | | Fades the picture in when it arrives. |
| `onLoad` | `(size: ImageSize) => void` | | Loaded, with the picture's own `{ width, height }`. |
| `onError` | `(error: Error) => void` | | Cannot load. |
| `onStatusChange` | `(status: ImageStatus) => void` | | `"empty"`, `"loading"`, `"loaded"` or `"error"`. |

With a `width` and neither `height` nor `aspectRatio`, the box is 0 high until the picture loads, then follows its proportions. A new `src` starts loading again.

## Focus and remote keys

None: an image is not focusable.

## Mouse and pointer

None of its own: the focusable around it takes hover and clicks.

## Accessibility

An image is not announced. Put what a pressable picture does in its focusable's `label`; keep `alt` for the same words where you need them.

## Adapters

The host contract's optional `Image` component draws a box with an image (`HostImageProps`: `src`, `fit`, `svg`, the box's `color` as a tint, `onLoad`, `onError`); `useHasImages()` tells whether the adapter has one. Without it, `Image` shows its fallback. `@tvui-kit/adapter-solidtv` implements it in its `image` module with a `<view src>`: `fit` becomes the renderer's `resizeMode`, `svg` its `imageType`, and the renderer's `loaded` and `failed` events call `onLoad` and `onError`. The renderer loads a picture once it is first on screen.

## Theme tokens

None. The styled [Image](/components/image) reads the theme.
