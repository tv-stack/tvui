---
title: Image
description: Hình ảnh không style, với cách lấp khung, trạng thái tải, placeholder và fallback.
group: Base
order: 40
---

`Image` vẽ một bức ảnh trong một box có kích thước bạn đặt và theo dõi việc tải: `placeholder` hiện khi đang tải, `fallback` khi không có nguồn hoặc lỗi, và ảnh có thể hiện dần khi tới. Nó thêm khả năng tính kích thước từ tỉ lệ khung hình hoặc từ chính bức ảnh. Giao diện (màu của box, các góc, thứ mà placeholder và fallback vẽ) là của bạn. Nó vẽ qua [host component `Image`](/base/host#image) tuỳ chọn của adapter.

## Import

```tsx
import { Image } from "@tvui-kit/base";
```

Adapter phải vẽ được ảnh; với `@tvui-kit/adapter-solidtv`, hãy thêm module tuỳ chọn `image` của nó:

```tsx
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { image } from "@tvui-kit/adapter-solidtv/image";

const { render } = createRendererWith([image]);
```

## Cách dùng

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

`color` tô box phía sau ảnh; `radius` bo các góc của chính bức ảnh.

### Đang tải và lỗi

`placeholder` được vẽ lên box trong khi ảnh tải, `fallback` khi không có `src`, ảnh lỗi, hoặc adapter không vẽ ảnh. `fadeIn` làm ảnh hiện dần; `onStatusChange` báo từng trạng thái:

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

### Cách lấp khung

<tv-preview name="base/image/fit"></tv-preview>

```tsx
<Box direction="row" gap={40}>
  <Image src="/images/panorama.jpg" fit="cover" width={360} height={360} />
  <Image src="/images/panorama.jpg" fit="contain" width={360} height={360} />
  <Image src="/images/panorama.jpg" fit="fill" width={360} height={360} />
</Box>;
```

### Một poster có focus

Ảnh không nhận focus; một [Button](/base/button) bao quanh nó thì nhận, và mang tên phim làm label:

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

Mọi prop của [Box](/base/host#box) trừ `children`, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `src` | `string` | | Địa chỉ của ảnh: một URL, một đường dẫn hoặc một `data:` URL. |
| `fit` | `"cover" \| "contain" \| "fill"` | `"cover"` | Lấp đầy và cắt bớt, hiện trọn, hoặc kéo giãn. |
| `svg` | `boolean` | `false` | Nguồn là SVG mà địa chỉ không kết thúc bằng `.svg`. |
| `aspectRatio` | `number` | | Rộng chia cao: chiều cao tính từ `width` trước khi ảnh tới. |
| `tint` | `Color` | trắng | Nhân với màu của ảnh. |
| `alt` | `string` | | Ảnh hiện gì, cho label và fallback của bạn. |
| `placeholder` | `Element` | | Vẽ khi đang tải. |
| `fallback` | `Element` | | Vẽ khi không có nguồn, lỗi, hoặc không hỗ trợ ảnh. |
| `fadeIn` | `Motion` | | Làm ảnh hiện dần khi tới. |
| `onLoad` | `(size: ImageSize) => void` | | Đã tải, kèm `{ width, height }` gốc của ảnh. |
| `onError` | `(error: Error) => void` | | Không tải được. |
| `onStatusChange` | `(status: ImageStatus) => void` | | `"empty"`, `"loading"`, `"loaded"` hoặc `"error"`. |

Với `width` mà không có `height` lẫn `aspectRatio`, box cao 0 cho tới khi ảnh tải xong, rồi theo tỉ lệ của ảnh. Một `src` mới bắt đầu tải lại.

## Focus và phím remote

Không có: ảnh không nhận focus.

## Chuột và con trỏ

Tự nó không có: focusable bao quanh nhận hover và click.

## Trợ năng

Ảnh không được đọc. Hãy nói ảnh bấm được làm gì trong `label` của focusable; giữ `alt` cho cùng những chữ đó ở nơi bạn cần.

## Adapter

Component `Image` tuỳ chọn của host contract vẽ một box có ảnh (`HostImageProps`: `src`, `fit`, `svg`, `color` của box làm tint, `onLoad`, `onError`); `useHasImages()` cho biết adapter có nó hay không. Không có nó, `Image` hiện fallback. `@tvui-kit/adapter-solidtv` hiện thực nó trong module `image` bằng một `<view src>`: `fit` thành `resizeMode` của renderer, `svg` thành `imageType`, và sự kiện `loaded` và `failed` của renderer gọi `onLoad` và `onError`. Renderer tải ảnh khi nó lần đầu xuất hiện trên màn hình.

## Theme token

Không có. [Image](/components/image) có style đọc theme.
