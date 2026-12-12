---
title: Spinner
description: Chỉ báo đang bận có style, đứng một mình hoặc kèm nhãn.
group: Component
order: 27
---

`Spinner` là một chỉ báo đang bận có style cho những lần chờ không biết trước thời lượng: các chấm màu foreground đuổi nhau quanh một vòng, kèm một nhãn tuỳ chọn bên cạnh hoặc bên dưới. Nó được xây dựng trên [Spinner](/base/spinner) của base.

## Import

```tsx
import { Spinner } from "@tvui-kit/component";
```

## Cách dùng

<tv-preview name="component/spinner/usage"></tv-preview>

```tsx
<Spinner label="Loading channels" speak />;
```

### Kích thước

`sm` 32, `md` 48 (mặc định) và `lg` 80 pixel, hoặc một con số:

<tv-preview name="component/spinner/sizes"></tv-preview>

```tsx
<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />
<Spinner size={120} />
```

### Hình dạng và màu

<tv-preview name="component/spinner/shapes"></tv-preview>

```tsx
<Spinner />
<Spinner shape="dots" size="sm" />
<Spinner color="#3b82f6ff" count={12} />
```

### Vị trí nhãn

Nhãn hiển thị sau spinner (`end`, mặc định), bên dưới nó (`bottom`), hoặc không hiển thị (`none`: vẫn được đọc khi có `speak`):

<tv-preview name="component/spinner/placement"></tv-preview>

```tsx
<Spinner label="Loading" />
<Spinner size="lg" label="Preparing your profile" labelPlacement="bottom" />
```

### Một màn hình đang tải

Một spinner lớn giữa màn hình, được đọc khi nó xuất hiện. Khi nội dung tới, focus chuyển sang nội dung. Bấm OK ở "Load again" để xem lại:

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

Nhận mọi prop của [Spinner base](/base/spinner#props) trừ `size`, `dot`, `color` và `style`, thêm:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `size` | `"sm" \| "md" \| "lg" \| number` | `"md"` | 32, 48 hoặc 80 pixel, hoặc một kích thước. |
| `color` | `Color` | `colors.foreground` | Màu chấm. |
| `label` | `string` | | Thứ đang được tải: được hiển thị, và được đọc khi có `speak`. |
| `labelPlacement` | `"end" \| "bottom" \| "none"` | `"end"` | Chỗ nhãn hiển thị. |
| `speak` | `boolean` | `false` | Đọc `label` khi spinner xuất hiện. |
| `shape` | `"ring" \| "dots"` | `"ring"` | Một vòng chấm, hoặc một hàng ba chấm. |
| `count` | `number` | 8 (vòng), 3 (hàng) | Số chấm. |
| `period` | `number` | `1000` | Một chu kỳ, tính bằng mili giây. |
| `animated` | `boolean` | `true` | `false` giữ nó đứng yên. |

## Trạng thái

| Trạng thái | Giao diện |
| --- | --- |
| đang chạy | Chấm dẫn đầu màu `color` sáng hoàn toàn, các chấm khác mờ dần phía sau. |
| giảm chuyển động | Mọi chấm cùng nhấp nháy. |
| `animated={false}` | Đứng yên. |

## Focus và phím remote

Spinner không nhận focus. Giữ focus ở Huỷ hoặc Quay lại trong lúc nó hiển thị, và chuyển focus tới nội dung khi nội dung tới.

## Chuột và con trỏ

Không xử lý con trỏ: hover và click đi xuyên qua.

## Trợ năng

- `label` kèm `speak` được đọc một lần, khi spinner xuất hiện; với `labelPlacement="none"` nhãn được đọc nhưng không hiển thị.
- Thông báo khi lần chờ kết thúc, hoặc chuyển focus tới thứ vừa tới.
- Các chấm nhấp nháy tại chỗ khi chuyển động được giảm.

## Adapter

Chạy trên mọi adapter: chỉ có các box và độ trong suốt. Vòng lặp chạy trên đồng hồ khung hình của adapter khi có (`motion` từ `@tvui-kit/adapter-solidtv/motion`).

## Theme token

`colors.foreground`, `mutedForeground` (nhãn); `typography.fontFamily`, `sm` (`md` từ 80 pixel); `spacing.sm`; `motion.reduced`.
