---
title: Rating
description: "Đánh giá có style: một hàng biểu tượng để chấm điểm một bộ phim, một tập hay một ứng dụng."
group: Component
order: 28
---

`Rating` là một hàng biểu tượng được tô tới một giá trị: người xem chấm điểm một bộ phim hay một tập, hoặc ứng dụng hiện điểm trung bình. Các biểu tượng có kích thước theo thang chữ của theme và được tô màu `colors.primary` (hoặc màu của riêng bạn) trên nền `colors.muted`. Giá trị có thể theo nửa đơn vị, số biểu tượng tùy bạn, và `readOnly` hiện một giá trị mà không nhận focus. Nó được xây dựng trên [Rating](/base/rating) của base.

Trên TV, rating là một điểm dừng focus: Left và Right đổi giá trị, một phím số trên remote đặt giá trị ngay, còn Up và Down chuyển focus đi.

Biểu tượng mặc định là một [Icon](/components/icon) ngôi sao đặc: `star` cho biểu tượng đầy hay rỗng, `starHalf` phủ lên cho nửa đơn vị. Icon là ảnh, nên trên `@tvui-kit/adapter-solidtv` ứng dụng cần bật module tùy chọn `image` (xem [Adapter](#adapter)); không có ảnh thì biểu tượng trở về chấm tròn vẽ bằng các box. Truyền `item` để vẽ một ảnh hay hình bất kỳ, hoặc `RatingPip` để dùng chấm tròn.

## Import

```tsx
import { Rating } from "@tvui-kit/component";
```

## Cách dùng

<tv-preview name="component/rating/usage"></tv-preview>

```tsx
<Rating label="Rate this film" defaultValue={3} />;
```

### Controlled

<tv-preview name="component/rating/controlled"></tv-preview>

```tsx
const [stars, setStars] = createSignal(0);

<Box direction="column" gap={24}>
  <Rating label="Your rating" value={stars()} onValueChange={setStars} />
  <Text>{stars() ? `You gave it ${stars()} of 5` : "Not rated yet"}</Text>
</Box>;
```

### Kích thước

`size` lấy kích thước biểu tượng từ chiều cao dòng `sm`, `md` và `lg` của theme, hoặc một số pixel:

<tv-preview name="component/rating/sizes"></tv-preview>

```tsx
<List orientation="vertical" gap={32}>
  <Rating size="sm" label="Small" defaultValue={3} />
  <Rating size="md" label="Medium" defaultValue={3} />
  <Rating size="lg" label="Large" defaultValue={3} />
</List>;
```

### Màu

<tv-preview name="component/rating/color"></tv-preview>

```tsx
<List orientation="vertical" gap={32}>
  <Rating label="Gold" color="#facc15ff" defaultValue={4} />
  <Rating label="Green" color="#22c55eff" defaultValue={2} />
</List>;
```

### Nửa đơn vị

`half` cho giá trị đi theo nửa đơn vị: Left và Right tăng giảm nửa đơn vị, và con trỏ chọn nửa biểu tượng mà nó đang ở trên:

<tv-preview name="component/rating/half"></tv-preview>

```tsx
<Rating half label="Critics" defaultValue={3.5} />;
```

### Số biểu tượng

`count` đặt số biểu tượng (mặc định 5); `unit` là tên gọi của chúng khi giá trị được đọc lên. Một phím số đặt giá trị tới 9:

<tv-preview name="component/rating/count"></tv-preview>

```tsx
<Rating count={10} unit="points" label="Score" defaultValue={7} size="sm" />;
```

### Chỉ đọc

`readOnly` chỉ vẽ giá trị: không là điểm dừng focus, không nhận con trỏ. Dùng nó cho điểm trung bình cạnh số lượt đánh giá:

<tv-preview name="component/rating/readOnly"></tv-preview>

```tsx
<Box direction="row" align="center" gap={24}>
  <Rating readOnly half defaultValue={4.5} size="sm" color="#facc15ff" />
  <Text>4.5 · 1,204 reviews</Text>
</Box>;
```

### Xóa và vô hiệu hóa

Mặc định, bấm vào giá trị hiện tại sẽ xóa nó về 0, để người xem có thể bỏ đánh giá, và **Home** cùng phím **0** cũng vậy. `clearable={false}` giữ nguyên giá trị khi bấm vào giá trị hiện tại. Rating bị vô hiệu hóa sẽ mờ đi và bị bỏ qua:

<tv-preview name="component/rating/states"></tv-preview>

```tsx
<List orientation="vertical" gap={32}>
  <Rating label="Can clear" defaultValue={3} />
  <Rating label="Cannot clear" clearable={false} defaultValue={3} />
  <Rating label="Disabled" disabled defaultValue={2} />
</List>;
```

### Biểu tượng của riêng bạn

`item` vẽ từng biểu tượng. Nó nhận `index` của biểu tượng, độ đầy (`fill`: 0, 0.5 hoặc 1), `size`, hai màu, và `preview` khi con trỏ đang hiện thử một giá trị trước khi đặt:

<tv-preview name="component/rating/item"></tv-preview>

```tsx
<Rating
  label="Spice level"
  unit="chillies"
  count={4}
  defaultValue={2}
  item={(p) => (
    <Box
      width={p.size}
      height={p.size}
      direction="row"
      justify="center"
      align="end"
    >
      <Box
        width={p.size / 2}
        height={p.size}
        radius={p.size / 4}
        color={p.fill ? "#ef4444ff" : theme.colors.muted}
        alpha={p.preview ? 0.6 : 1}
      />
    </Box>
  )}
/>;
```

## Props

Mọi prop của [Rating của base](/base/rating) trừ `size`, `spacing`, `emptyColor`, `inset` và `style`, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `label` | `string` | | Được đọc lên cùng giá trị. |
| `value` | `number` | | Giá trị controlled, từ 0 (chưa đánh giá) tới `count`. |
| `defaultValue` | `number` | `0` | Giá trị ban đầu khi uncontrolled. |
| `onValueChange` | `(value: number) => void` | | Được gọi với giá trị mới. |
| `count` | `number` | `5` | Số biểu tượng. |
| `half` | `boolean` | `false` | Giá trị theo nửa đơn vị. |
| `clearable` | `boolean` | `true` | Bấm vào giá trị hiện tại sẽ xóa nó. |
| `readOnly` | `boolean` | `false` | Chỉ hiện giá trị: không focus, không con trỏ. |
| `disabled` | `boolean` | `false` | Độ mờ đục 40%, bị điều hướng và con trỏ bỏ qua. |
| `size` | `"sm" \| "md" \| "lg" \| number` | `"md"` | Kích thước biểu tượng: chiều cao dòng của theme, hoặc pixel. Các biểu tượng cách nhau một phần tư kích thước đó. |
| `color` | `Color` | `colors.primary` | Màu của biểu tượng đầy. |
| `unit` | `string` | `"stars"` | Tên gọi của các biểu tượng khi được đọc lên. |
| `item` | `(props: RatingItemProps) => Element` | `RatingStar` | Vẽ một biểu tượng. |

## Trạng thái

| Trạng thái | Giao diện |
| --- | --- |
| bình thường | Biểu tượng `colors.muted`, biểu tượng đầy màu `color` (mặc định `colors.primary`); nửa đơn vị vẽ `starHalf` màu `color` trên một ngôi sao `colors.muted`. |
| xem thử | Khi con trỏ đang rê hoặc kéo, các biểu tượng hiện giá trị dưới nó với độ mờ đục 60%. |
| `$focus` | Cả hàng có nền `colors.surface` và vòng dày `focus.ringWidth` màu `colors.ring`. |
| `$disabled` | Độ mờ đục 40%. |

## Focus và phím remote

| Phím | Hành động |
| --- | --- |
| **Right** / **Left** | Thêm hoặc bớt một biểu tượng (hoặc nửa), từ 0 tới `count`. Vẫn bị giữ lại ở hai đầu. |
| **0**–**9** | Đặt giá trị đó, tối đa `count`; **0** xóa nó. |
| **Home** / **End** | Xóa giá trị / tô đầy mọi biểu tượng. |
| **Up** / **Down** | Không bị giữ lại: chúng chuyển focus. |
| **Enter** / OK, **Back** | Không bị giữ lại. |

Khi con trỏ đang được dùng với một adapter ẩn dáng focus (`focusVisible` với `@tvui-kit/adapter-solidtv`), dáng focus của các ngôi sao cũng không được vẽ. Focus vẫn ở nguyên chỗ, và phím kế tiếp vẽ lại nó (xem [Host components](/base/host#dáng-focus-khi-dùng-con-trỏ)).

## Chuột và con trỏ

Khi [`usePointer`](/base/pointer) đang chạy:

- **Rê chuột** đánh dấu rating và hiện thử giá trị dưới con trỏ (với `hover` của adapter); rời đi sẽ trả lại giá trị. Focus vẫn ở chỗ cũ.
- **Click** đặt giá trị dưới con trỏ; click vào giá trị hiện tại sẽ xóa nó (trừ khi `clearable={false}`).
- **Kéo** qua các biểu tượng hiện thử khi di chuyển; thả ra sẽ đặt giá trị.
- Rating **bị vô hiệu hóa** và **chỉ đọc** bỏ qua con trỏ.

## Cảm ứng

- **Chạm** đặt giá trị dưới ngón tay; **kéo** qua các biểu tượng rồi nhấc lên để đặt giá trị dưới đó. Trang không cuộn khi ngón tay đang ở trên rating.

## Trợ năng

Khi nhận focus, trình đọc màn hình đọc `"Rate this film, 3 of 5 stars"`, hoặc `"Your rating, not rated, 5 stars"`. Mỗi thay đổi bằng phím đọc giá trị mới (`"4 of 5"`, `"not rated"`), ngắt câu đang đọc. Rating chỉ đọc không nhận focus và không được đọc lên: hãy đặt giá trị của nó vào đoạn chữ bên cạnh.

## Adapter

Chạy được trên mọi adapter: nó được dựng từ các [host component](/base/host). Ngôi sao mặc định là icon, được vẽ bằng `Image` của adapter; trên `@tvui-kit/adapter-solidtv` hãy bật module tùy chọn `image`:

```tsx
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { image } from "@tvui-kit/adapter-solidtv/image";

createRendererWith([image]).render(() => <App />);
```

Không có ảnh, các biểu tượng là chấm tròn vẽ bằng các box (qua các shader mặc định của @solidtv/solid, `registerDefaultShaders`), nên rating vẫn hiện giá trị. Chỉ hai icon `star` và `starHalf` được đóng gói, không phải cả bộ. Xem thử khi rê chuột cần `onHover` của `Focusable`, mà `@tvui-kit/adapter-solidtv` thêm bằng module tùy chọn `hover`; không có nó, con trỏ vẫn đặt được giá trị.

## Theme token

`colors.primary`, `muted`, `surface`, `ring`; `typography.sm`, `md`, `lg` (`lineHeight`, theo `size`); `spacing.xs` (chỗ cho vòng focus); `radius.md`; `focus.ringWidth`.
