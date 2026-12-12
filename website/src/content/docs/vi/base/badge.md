---
title: Badge
description: Một con số, chấm hoặc chữ ngắn không style, gắn vào góc của một icon, avatar hay poster.
group: Base
order: 43
---

`Badge` gắn một dấu nhỏ vào một góc của phần tử con: số thứ mới (`3`, `99+`), một chấm (online, có gì mới), một icon (đã xác minh) hoặc một chữ (`NEW`, `4K`). Nó ẩn khi không có gì để hiện (con số bằng 0), đo phần tử con để tìm góc, và có thể hiện ra hay thu lại có animation. Không có phần tử con, nó được vẽ nội dòng.

## Import

```tsx
import { Badge } from "@tvui-kit/base";
```

## Cách dùng

<tv-preview name="base/badge/usage"></tv-preview>

```tsx
const [count, setCount] = createSignal(3);

<Box direction="row" gap={64}>
  <Badge
    count={count()}
    color="#dc2626ff"
    textColor="#ffffffff"
    border={{ width: 3, color: "#0a0a0aff" }}
    motion={{ duration: 200 }}
  >
    <Box width={96} height={96} radius={16} color="#404040ff" />
  </Badge>
  <Badge
    dot
    color="#22c55eff"
    placement="bottom-end"
    offset={[-12, -12]}
    dotSize={24}
  >
    <Box width={96} height={96} radius={48} color="#404040ff" />
  </Badge>
  <Badge
    content="NEW"
    size={36}
    color="#3b82f6ff"
    textColor="#ffffffff"
    placement="top-start"
    offset={[40, 24]}
  >
    <Box width={160} height={96} radius={16} color="#404040ff" />
  </Badge>
</Box>;
```

Badge là một viên thuốc: cao bằng `size`, rộng bằng chữ của nó, và tròn khi chữ chỉ có một ký tự. `color` tô nó, `border` tạo vòng quanh nó (với màu nền, vòng này tách nó khỏi phần tử con).

## Props

Mọi prop của [Box](/base/host#box) trừ `children`, `width` và `height`, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `count` | `number` | | Một con số: ẩn khi bằng 0, `max+` khi lớn hơn `max`. |
| `max` | `number` | `99` | Con số lớn nhất được hiện nguyên. |
| `dot` | `boolean` | `false` | Một chấm không có số. |
| `icon` | `Element` | | Một icon trong badge. |
| `content` | `string` | | Chữ của bạn. |
| `show` | `boolean` | khi có nội dung | Hiện hoặc ẩn nó. |
| `children` | `Element` | | Thứ nó nằm trên. |
| `placement` | `"top-end" \| "top-start" \| "bottom-end" \| "bottom-start"` | `"top-end"` | Góc. |
| `offset` | `[x, y]` | tâm nằm trên góc | Dịch khỏi góc, tính bằng pixel. |
| `size` | `number` | `32` | Chiều cao của badge số, icon hoặc chữ. |
| `dotSize` | `number` | `16` | Rộng và cao của một chấm. |
| `textColor` | `Color` | | Màu chữ. |
| `fontFamily` | `string` | | Font của chữ. |
| `fontSize` | `number` | 60% của `size` | Cỡ chữ. |
| `paddingX` | `number` | 25% của `size` | Khoảng trống mỗi bên chữ. |
| `motion` | `Motion` | tức thì | Cách nó hiện ra và thu lại. |

`badgeText(count, max?)` từ `@tvui-kit/core` cho chữ mà một con số hiện ra (`""`, `"7"`, `"99+"`).

## Focus và phím remote

Không có: badge không nhận focus, và không thay đổi focus hay kích thước của thứ nó nằm trên.

## Chuột và con trỏ

Không có: lượt bấm tới thứ nó nằm trên.

## Trợ năng

Badge chỉ được vẽ, không được đọc. Thêm điều nó nói vào label của control mà nó thuộc về: `badgeLabel(count, max?, noun?)` từ `@tvui-kit/core` cho `"3 new"` hoặc `"more than 99 new"`, và `""` khi không có.

## Adapter

Được dựng từ box và text: chạy trên mọi adapter.

## Theme token

Không có. [Badge](/components/badge) có style đọc theme.
