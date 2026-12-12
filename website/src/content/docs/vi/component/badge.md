---
title: Badge
description: Một con số, chấm hoặc icon trên góc của một icon, một avatar hay một poster.
group: Component
order: 63
---

`Badge` đặt một chỉ báo nhỏ lên một góc của nội dung: số tin nhắn chưa đọc trên chiếc chuông, chấm online trên avatar, chữ `NEW` trên poster. Một con số tự ẩn khi bằng 0 và dừng ở `99+`; badge hiện ra, đổi kích thước và biến mất theo motion của theme. Nó được xây dựng trên [Badge](/base/badge) của base.

Badge không nhận focus và không được đọc: hãy nói điều nó thể hiện trong label của control mà nó nằm trên (xem [Trợ năng](#trợ-năng)).

## Import

```tsx
import { Badge } from "@tvui-kit/component";
```

## Cách dùng

Bọc nội dung lại; badge nằm giữa góc trên phía cuối của nó:

<tv-preview name="component/badge/usage"></tv-preview>

```tsx
<Box direction="row" gap={64}>
  <Badge count={3}>
    <Icon icon={bell} size="lg" />
  </Badge>
  <Badge count={42}>
    <Icon icon={mail} size="lg" />
  </Badge>
  <Badge count={120}>
    <Icon icon={download} size="lg" />
  </Badge>
  <Badge count={0}>
    <Icon icon={bell} size="lg" />
  </Badge>
</Box>;
```

### Số, chấm, icon và chữ

`count` hiện một con số; `dot` một chấm không có số (có gì đó mới); `icon` một element bất kỳ, như một [Icon](/components/icon); `content` một đoạn chữ ngắn của bạn:

<tv-preview name="component/badge/kinds"></tv-preview>

```tsx
<Box direction="row" gap={64} align="center">
  <Badge count={7}>
    <Icon icon={bell} size="lg" />
  </Badge>
  <Badge dot>
    <Icon icon={bell} size="lg" />
  </Badge>
  <Badge
    icon={<Icon icon={badgeCheck} size={20} color="#fafafaff" />}
    tone="info"
  >
    <Icon icon={mail} size="lg" />
  </Badge>
  <Badge content="NEW" tone="primary">
    <Icon icon={download} size="lg" />
  </Badge>
</Box>;
```

### Giá trị tối đa

Một con số lớn hơn `max` (mặc định 99) hiện thành `max+`:

<tv-preview name="component/badge/max"></tv-preview>

```tsx
<Box direction="row" gap={64}>
  <Badge count={99}>
    <Icon icon={mail} size="lg" />
  </Badge>
  <Badge count={100}>
    <Icon icon={mail} size="lg" />
  </Badge>
  <Badge count={1500} max={999}>
    <Icon icon={mail} size="lg" />
  </Badge>
</Box>;
```

### Tone

`tone` chọn màu: `"danger"` (mặc định: thông báo), `"primary"`, `"secondary"`, `"success"`, `"warning"` hoặc `"info"`. `color` và `textColor` đặt màu bất kỳ:

<tv-preview name="component/badge/tones"></tv-preview>

```tsx
<Box direction="row" gap={32} align="center">
  <Badge content="danger" tone="danger" />
  <Badge content="primary" tone="primary" />
  <Badge content="secondary" tone="secondary" />
  <Badge content="success" tone="success" />
  <Badge content="warning" tone="warning" />
  <Badge content="info" tone="info" />
</Box>;
```

### Kích thước

`size` là `"sm"` (cao 24 pixel), `"md"` (32, mặc định) hoặc `"lg"` (40). Một chấm cao bằng một nửa:

<tv-preview name="component/badge/sizes"></tv-preview>

```tsx
<Box direction="row" gap={64} align="center">
  <Badge count={5} size="sm">
    <Icon icon={bell} size="md" />
  </Badge>
  <Badge count={5}>
    <Icon icon={bell} size="lg" />
  </Badge>
  <Badge count={5} size="lg">
    <Icon icon={bell} size={64} />
  </Badge>
</Box>;
```

### Trên avatar

`placement` chọn góc (`"top-end"`, `"top-start"`, `"bottom-end"`, `"bottom-start"`) và `offset` dịch badge khỏi góc, tính bằng pixel. Trên avatar tròn, hãy dịch nó vào phía hình tròn:

<tv-preview name="component/badge/onAvatar"></tv-preview>

```tsx
<Box direction="row" gap={64}>
  <Badge
    dot
    tone="success"
    placement="bottom-end"
    offset={[-14, -14]}
    size="lg"
  >
    <Avatar name="Ada Lovelace" src={ada} size="lg" />
  </Badge>
  <Badge count={4} offset={[-20, 20]}>
    <Avatar name="Grace Hopper" src={grace} size="lg" />
  </Badge>
  <Badge
    icon={<Icon icon={badgeCheck} size={24} color="#fafafaff" />}
    tone="info"
    placement="bottom-end"
    offset={[-20, -20]}
    size="lg"
  >
    <Avatar name="Alan Turing" size="lg" />
  </Badge>
</Box>;
```

### Trên poster

<tv-preview name="component/badge/onPoster"></tv-preview>

```tsx
<Badge
  content="NEW"
  tone="danger"
  size="lg"
  placement="top-start"
  offset={[48, 36]}
>
  <Image
    src="/images/city-tall.jpg"
    alt="Night City"
    width={240}
    height={360}
  />
</Badge>;
```

### Trong một hàng

Không có nội dung, badge được vẽ nội dòng, như con số ở cuối một hàng menu. Label của hàng mang theo con số:

<tv-preview name="component/badge/inline"></tv-preview>

```tsx
const row = (label: string, count: number) => (
  <Focusable
    label={count ? `${label}, ${badgeLabel(count)}` : label}
    width={480}
    style={rowLook}
  >
    <Text>{label}</Text>
    <Badge count={count} tone="secondary" />
  </Focusable>
);

<List orientation="vertical" autofocus gap={8}>
  {row("Downloads", 3)}
  {row("Watchlist", 12)}
  {row("Messages", 0)}
</List>;
```

### Con số thay đổi

Badge có animation khi con số xuất hiện, rộng ra và biến mất. Label của control đi theo nó:

<tv-preview name="component/badge/live"></tv-preview>

```tsx
const [count, setCount] = createSignal(1);
const label = () =>
  count()
    ? `Notifications, ${badgeLabel(count(), 99, "unread")}`
    : "Notifications";

<Badge count={count()}>
  <Icon icon={bell} size="lg" />
</Badge>;
```

## Props

Mọi prop của [Badge base](/base/badge), cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `count` | `number` | | Một con số: ẩn khi bằng 0, `max+` khi lớn hơn `max`. |
| `max` | `number` | `99` | Con số lớn nhất được hiện đầy đủ. |
| `dot` | `boolean` | `false` | Một chấm không có số. |
| `icon` | `Element` | | Một icon trong badge. |
| `content` | `string` | | Chữ của bạn thay cho con số. |
| `show` | `boolean` | khi có gì để hiện | Hiện hoặc ẩn bất kể nội dung. |
| `children` | `Element` | | Thứ nó nằm trên. Không có, badge được vẽ nội dòng. |
| `placement` | `"top-end" \| "top-start" \| "bottom-end" \| "bottom-start"` | `"top-end"` | Góc. |
| `offset` | `[x: number, y: number]` | `[0, 0]` | Dịch khỏi góc, tính bằng pixel. |
| `tone` | `Tone` | `"danger"` | Màu. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Cao 24, 32 hoặc 40 pixel. |
| `color`, `textColor` | `Color` | của tone | Màu bất kỳ. |
| `border` | `Border` | 3 px `colors.background` (2 px ở `sm`) | Vòng tách nó khỏi nội dung. |
| `motion` | `Motion` | của theme | Cách nó hiện ra, đổi kích thước và biến mất. |

`end` và `start` là phải và trái trong bố cục trái sang phải.

## Trạng thái

| Trạng thái | Giao diện |
| --- | --- |
| hiện | Nền màu tone, vòng màu nền, tâm nằm trên góc. |
| ẩn (count 0, `show={false}`) | Thu về 0 và trong suốt, theo motion. |

## Focus và phím remote

Badge không nhận focus và không xử lý phím.

## Chuột và con trỏ

Badge không nhận input con trỏ: hover và click tới control bao quanh hoặc bên dưới nó.

## Trợ năng

Badge chỉ được vẽ, không được đọc. Thêm điều nó thể hiện vào label của control mà nó thuộc về: `badgeLabel(count, max?, noun?)` từ `@tvui-kit/core` cho `"3 new"`, `"12 unread"` hoặc `"more than 99 new"`, và `""` khi không có, nên label sẽ là `"Messages, " + badgeLabel(3, 99, "unread")`. Một chấm chỉ có nghĩa nếu label nói ra (`"Ada Lovelace, online"`).

## Adapter

Chạy trên mọi adapter: box, text và phép đo chữ của adapter. Icon bên trong cần những gì icon đó cần (một [Icon](/components/icon) cần module image).

## Theme token

`colors.destructive`, `destructiveForeground` (tone mặc định), màu của các tone khác; `colors.background` (vòng); `typography.fontFamily`; `motion.duration`, `motion.easing`.
