---
title: Shimmer
description: Chữ đang tải chưa có style, với một vệt sáng quét qua.
group: Base
order: 19
---

`Shimmer` vẽ một dòng chữ với một vệt sáng quét qua nó: "Thinking…", "Generating subtitles…". Nó cho thấy có việc đang diễn ra, không cho biết đã đi được bao xa. Chữ luôn đọc được, và giữ nguyên là chữ thường khi chuyển động được giảm. Dải sáng được tạo từ các bản sao của chữ bị cắt theo vùng, tô bằng màu sáng, nên nó chạy trên mọi renderer mà không cần shader.

## Import

```tsx
import { Shimmer } from "@tvui-kit/base";
```

## Cách dùng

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

### Tuỳ chọn

`spread` đặt nửa độ rộng của dải theo tỉ lệ độ rộng của chữ (mặc định 0,3); `spreadPx` đặt nó bằng pixel, để các nhãn dài ngắn khác nhau dùng chung một dải. `reverse` quét từ phải sang trái, `period` đặt thời gian một lần quét (mặc định 2 giây), và `once` chỉ quét một lần. Với `width` chữ xuống dòng và dải đi qua mọi dòng. `animated={false}` để lại chữ thường:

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

Thay shimmer bằng nội dung thật (hoặc một lỗi) ngay khi việc xong: đừng bao giờ để nó chạy mãi.

## Props

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `children` | `string` | bắt buộc | Văn bản. Hãy để nó có nghĩa: đó là thứ còn lại khi không có chuyển động. |
| `fontFamily`, `fontSize`, `lineHeight` | `string`, `number`, `number` | của adapter | Kiểu chữ. `lineHeight` mặc định là 1,3 × `fontSize`. |
| `color` | `Color` | của adapter | Màu chữ. |
| `highlightColor` | `Color` | `"#ffffffff"` | Màu của dải. |
| `width` | `number` | độ rộng của chữ | Xuống dòng ở độ rộng này. |
| `maxLines` | `number` | | Với `width`, tối đa bấy nhiêu dòng. |
| `x`, `y`, `alpha` | `number` | | Vị trí và độ trong suốt. |
| `period` | `number` | `2000` | Một lần quét, tính bằng mili giây. |
| `spread` | `number` | `0.3` | Nửa độ rộng của dải, theo tỉ lệ độ rộng của chữ (0,05 đến 1). |
| `spreadPx` | `number` | | Nửa độ rộng của dải tính bằng pixel; thắng `spread`. |
| `reverse` | `boolean` | `false` | Quét từ phải sang trái. |
| `once` | `boolean` | `false` | Quét một lần, sau đó chữ đứng yên. |
| `animated` | `boolean` | `true` | `false` để lại chữ thường. |
| `speak` | `boolean` | `false` | Đọc văn bản khi nó xuất hiện. |

## Trạng thái

| Trạng thái | Giao diện |
| --- | --- |
| đang chạy | Dải, đậm dần về phía giữa, đi qua chữ mỗi `period` một lần. |
| sau `once` | Chữ thường. |
| giảm chuyển động, `animated={false}` | Chữ thường, không có dải. |

## Focus và phím remote

Shimmer không nhận focus và không xử lý phím. Đặt Huỷ hoặc Thử lại trong một [Button](/base/button) bên cạnh nó.

## Chuột và con trỏ

Không xử lý con trỏ: hover và click đi xuyên qua.

## Trợ năng

- Văn bản chính là thông điệp: `speak` đọc nó khi nó xuất hiện. Đừng dựa vào dải sáng, màu hay hướng của nó để truyền đạt điều gì.
- Khi việc xong, hiển thị và thông báo kết quả.
- Khi chuyển động được giảm (cài đặt của nền tảng qua adapter, hoặc `motion.reduced` của theme), nó là chữ thường.

## Adapter

Chạy trên mọi adapter: chữ, các box có vùng cắt, và đồng hồ vòng lặp dùng chung (xem [Host components](/base/host#chuyển-động)). Nó đo chữ bằng `measureText` của adapter để tính kích thước dải.

## Theme token

Không có. [Shimmer có style](/components/shimmer) lấy kiểu chữ và màu từ theme.
