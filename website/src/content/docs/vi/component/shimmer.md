---
title: Shimmer
description: Chữ đang tải có style, với một vệt sáng quét qua.
group: Component
order: 29
---

`Shimmer` là chữ đang tải có style: kiểu chữ của theme màu muted, được quét qua bởi một dải màu foreground. Dùng nó cho các nhãn hoạt động ngắn như "Thinking…" hay "Generating subtitles…". Nó được xây dựng trên [Shimmer](/base/shimmer) của base.

## Import

```tsx
import { Shimmer } from "@tvui-kit/component";
```

## Cách dùng

<tv-preview name="component/shimmer/usage"></tv-preview>

```tsx
<Shimmer>Thinking…</Shimmer>;
```

### Kích thước

<tv-preview name="component/shimmer/sizes"></tv-preview>

```tsx
<Shimmer size="sm">Indexing files…</Shimmer>
<Shimmer size="md">Generating subtitles…</Shimmer>
<Shimmer size="lg">Preparing your recap…</Shimmer>
```

### Tuỳ chọn

<tv-preview name="component/shimmer/options"></tv-preview>

```tsx
<Shimmer highlightColor="#3b82f6ff">Syncing with your phone…</Shimmer>
<Shimmer reverse period={3000} spread={0.5}>
  Right to left, broad and slow…
</Shimmer>
<Shimmer once>Swept once, then still</Shimmer>
```

### Trợ lý trả lời

Hiển thị shimmer trong lúc câu trả lời được tạo, rồi thay nó bằng câu trả lời. Bấm OK ở "Ask again":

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

Nhận mọi prop của [Shimmer base](/base/shimmer#props) trừ `fontFamily`, `fontSize` và `lineHeight`, thêm:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `children` | `string` | bắt buộc | Văn bản. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Cỡ chữ từ theme. |
| `color` | `Color` | `colors.mutedForeground` | Màu chữ. |
| `highlightColor` | `Color` | `colors.foreground` | Màu dải. Kiểm tra độ tương phản ở cả hai theme. |
| `period` | `number` | `2000` | Một lần quét, tính bằng mili giây. |
| `spread`, `spreadPx` | `number` | `0.3` | Nửa độ rộng của dải: theo tỉ lệ độ rộng của chữ, hoặc bằng pixel. |
| `reverse` | `boolean` | `false` | Từ phải sang trái. |
| `once` | `boolean` | `false` | Quét một lần, sau đó đứng yên. |
| `width`, `maxLines` | `number` | | Cho chữ xuống dòng. |
| `speak` | `boolean` | `false` | Đọc văn bản khi nó xuất hiện. |
| `animated` | `boolean` | `true` | `false` để lại chữ thường. |

## Trạng thái

| Trạng thái | Giao diện |
| --- | --- |
| đang chạy | Chữ `colors.mutedForeground` được một dải `colors.foreground` quét qua. |
| giảm chuyển động, `animated={false}`, sau `once` | Chữ thường màu `colors.mutedForeground`. |

## Focus và phím remote

Shimmer không nhận focus. Đặt Huỷ hoặc Thử lại trong một [Button](/components/button) bên cạnh nó.

## Chuột và con trỏ

Không xử lý con trỏ: hover và click đi xuyên qua.

## Trợ năng

Văn bản mang thông điệp; `speak` đọc nó khi nó xuất hiện. Thay shimmer bằng kết quả ngay khi việc xong, và thông báo kết quả. Nó giữ là chữ thường khi chuyển động được giảm.

## Adapter

Chạy trên mọi adapter: chữ, vùng cắt và đồng hồ vòng lặp dùng chung. Nó đo chữ bằng `measureText` của adapter.

## Theme token

`colors.mutedForeground`, `foreground`; `typography.fontFamily`, `sm`, `md`, `lg`; `motion.reduced`.
