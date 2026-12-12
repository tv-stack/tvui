---
title: Rating
description: "Đánh giá chưa có style: một hàng biểu tượng đặt bằng remote, con trỏ hoặc cảm ứng."
group: Base
order: 18
---

`Rating` là đánh giá chưa có style: một hàng biểu tượng (ngôi sao) được tô tới một giá trị, theo từng biểu tượng hoặc theo nửa. Nó là một điểm dừng focus: Left và Right đổi giá trị, một phím số đặt giá trị, còn Up và Down chuyển focus đi. Con trỏ hiện thử giá trị dưới nó và một cú click hay một cú chạm sẽ đặt giá trị. `readOnly` chỉ vẽ giá trị. Mặc định các biểu tượng là ngôi sao đặc vẽ bằng [Icon](/base/icon): `star` màu `emptyColor` với `star` (hoặc `starHalf` cho nửa) màu `color` phủ lên trên. `RatingPip` vẽ chấm tròn thay thế, còn `item` vẽ biểu tượng của riêng bạn.

## Import

```tsx
import {
  Rating,
  RatingPip,
  RatingStar,
  type RatingItemProps,
} from "@tvui-kit/base";
```

## Cách dùng

`inset` chừa chỗ quanh các biểu tượng cho vòng focus vẽ bằng `style`:

<tv-preview name="base/rating/usage"></tv-preview>

```tsx
const [value, setValue] = createSignal(3);

<Rating
  label="Your rating"
  value={value()}
  onValueChange={setValue}
  inset={12}
  style={{
    border: { width: 0, color: "#3b82f6ff" },
    radius: 12,
    $focus: { border: { width: 4, color: "#3b82f6ff" } },
  }}
/>;
```

### Nửa đơn vị

<tv-preview name="base/rating/half"></tv-preview>

```tsx
<Rating half label="Rating" defaultValue={2.5} size={56} inset={12} />;
```

### Chấm tròn

`RatingPip` vẽ chấm tròn bằng các box, không cần ảnh:

<tv-preview name="base/rating/pips"></tv-preview>

```tsx
<Rating label="Rating" defaultValue={3} inset={12} item={RatingPip} />;
```

### Biểu tượng của riêng bạn

<tv-preview name="base/rating/item"></tv-preview>

```tsx
<Rating
  label="Signal"
  unit="bars"
  count={4}
  defaultValue={3}
  spacing={6}
  inset={12}
  item={(p) => (
    <Box width={p.size} height={p.size} direction="row" align="end">
      <Box
        width={p.size}
        height={(p.size * (p.index + 1)) / 4}
        radius={4}
        color={p.fill ? "#22c55eff" : "#404040ff"}
        alpha={p.preview ? 0.6 : 1}
      />
    </Box>
  )}
/>;
```

### Chỉ đọc

<tv-preview name="base/rating/readOnly"></tv-preview>

```tsx
<Rating readOnly defaultValue={4} size={32} />;
```

## Props

Mọi prop của [Focusable](/base/host#focusable) trừ `children`, `onPress`, `onKeyDown`, `onHover` và các handler con trỏ, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `value` | `number` | | Giá trị controlled, từ 0 tới `count`, làm tròn theo biểu tượng (hoặc nửa). |
| `defaultValue` | `number` | `0` | Giá trị ban đầu khi uncontrolled. |
| `onValueChange` | `(value: number) => void` | | Một phím, một cú click hay một cú chạm, một lần kéo qua các biểu tượng. |
| `count` | `number` | `5` | Số biểu tượng. |
| `half` | `boolean` | `false` | Giá trị theo nửa đơn vị. |
| `clearable` | `boolean` | `true` | Bấm vào giá trị hiện tại sẽ xóa nó về 0. |
| `readOnly` | `boolean` | `false` | Một hàng đơn thuần: không focus, không con trỏ. Chỉ đọc một lần. |
| `disabled` | `boolean` | `false` | Không focus, không phím, không con trỏ. |
| `label` | `string` | | Được đọc lên cùng giá trị. |
| `unit` | `string` | `"stars"` | Tên gọi của các biểu tượng khi được đọc lên. |
| `size` | `number` | `40` | Kích thước một biểu tượng. |
| `spacing` | `number` | `8` | Khoảng cách giữa các biểu tượng. |
| `inset` | `number` | `0` | Khoảng trống quanh các biểu tượng, bên trong focusable. |
| `color`, `emptyColor` | `Color` | `#facc15ff`, `#404040ff` | Biểu tượng đầy, biểu tượng rỗng. |
| `item` | `(props: RatingItemProps) => Element` | `RatingStar` | Vẽ một biểu tượng: nhận `index`, `fill` (0, 0.5 hoặc 1), `size`, `preview`, `focused`, `color`, `emptyColor`. |

Logic giá trị nằm trong `@tvui-kit/core`: `snapRating`, `stepRating`, `ratingAt` (giá trị tại một điểm trên hàng), `pressRating` (bấm vào giá trị hiện tại sẽ xóa nó), `ratingFill` và `ratingLabel`. Nó không dùng Solid.

## Trạng thái

| Trạng thái | Khi nào |
| --- | --- |
| `$focus` | Rating đang có focus. |
| `$disabled` | `disabled` là true. |

Giá trị xem thử của con trỏ được truyền cho `item` dưới dạng `preview`.

## Focus và phím remote

- **Right** / **Left**: thêm hoặc bớt một biểu tượng (hoặc nửa). Vẫn bị giữ lại ở hai đầu, nên phím đang giữ không rời khỏi rating.
- **0**–**9**: giá trị đó, tối đa `count`.
- **Home** / **End**: 0 / `count`.
- **Up**, **Down**, **Enter** và **Back** không bị giữ lại.

Khi con trỏ đang được dùng với một adapter ẩn dáng focus (`focusVisible` với `@tvui-kit/adapter-solidtv`), `focused` mà mỗi mục nhận cũng không được vẽ. Focus vẫn ở nguyên chỗ, và phím kế tiếp vẽ lại nó (xem [Host components](/base/host#dáng-focus-khi-dùng-con-trỏ)).

## Chuột và con trỏ

Khi [`usePointer`](/base/pointer) đang chạy, rê chuột sẽ đánh dấu rating và hiện thử giá trị dưới con trỏ (với `hover` của adapter) (khoảng trống sau một biểu tượng được tính cùng biểu tượng đó). Một lần bấm giữ con trỏ lại: di chuyển sẽ hiện thử, và thả ra sẽ đặt giá trị, hoặc xóa nó khi đó là giá trị hiện tại và `clearable`. Kéo bằng cảm ứng không làm trang cuộn; một lần bấm bị hủy không đặt gì.

## Trợ năng

Khi nhận focus, trình đọc màn hình đọc `"<label>, 3 of 5 stars"` hoặc `"<label>, not rated, 5 stars"`; một thay đổi bằng phím đọc `"4 of 5"` hoặc `"not rated"`, ngắt câu đang đọc.

## Adapter

Cần `onKeyDown` và các handler con trỏ của `Focusable`; xem thử dưới con trỏ đang rê cần thêm `onHover`, là tùy chọn trong một adapter (`@tvui-kit/adapter-solidtv` thêm nó bằng module `hover`).

Ngôi sao mặc định là các [Icon](/base/icon), và Icon là một ảnh: nó cần `Image` của adapter. Trên `@tvui-kit/adapter-solidtv` đó là module tùy chọn `image`:

```tsx
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { image } from "@tvui-kit/adapter-solidtv/image";

createRendererWith([image]).render(() => <App />);
```

Không có nó (hoặc trên adapter không có `Image`), `RatingStar` vẽ một `RatingPip`, nên rating vẫn hiện giá trị. Chỉ hai icon `star` và `starHalf` được đóng gói, không phải cả bộ.

## Theme token

Không có.
