---
title: Avatar
description: Ảnh tròn của một người, với chữ viết tắt hoặc placeholder khi không có ảnh.
group: Component
order: 62
---

`Avatar` cho biết ai đang đăng nhập, ai đang trong buổi xem chung, ai đã gửi tin nhắn. Có ảnh thì nó vẽ ảnh trong một hình tròn; không có ảnh (hoặc khi ảnh đang tải, hoặc lỗi) nó vẽ chữ viết tắt tên người đó trên một màu chọn từ tên, và không có tên thì vẽ icon người. `AvatarGroup` xếp nhiều avatar thành một hàng chồng lên nhau. Cả hai được xây dựng trên [Avatar](/base/avatar) của base.

Avatar không phải điểm dừng focus: với màn hình chọn hồ sơ, hãy đặt mỗi avatar trong một focusable (xem [Chọn hồ sơ](#chọn-hồ-sơ)).

## Import

```tsx
import { Avatar, AvatarGroup } from "@tvui-kit/component";
```

Ảnh được vẽ bằng module image tuỳ chọn của adapter (xem [Adapter](#adapter)); chữ viết tắt không cần gì.

## Cách dùng

<tv-preview name="component/avatar/usage"></tv-preview>

```tsx
<Box direction="row" gap={40}>
  <Avatar name="Ada Lovelace" src="/images/person-1.jpg" />
  <Avatar name="Grace Hopper" src="/images/person-2.jpg" />
</Box>;
```

### Chữ viết tắt

Không có `src`, avatar hiện chữ cái đầu của từ đầu và từ cuối trong `name`. Màu của nó đến từ tên: một trong 12 sắc độ chia đều trên vòng màu, cùng độ sáng và độ đậm, nên mọi avatar nặng như nhau và chữ viết tắt luôn đọc được (độ tương phản trên 4.5:1) ở cả theme tối và sáng. Cùng một tên luôn có cùng một màu:

<tv-preview name="component/avatar/initials"></tv-preview>

```tsx
<Box direction="row" gap={40}>
  <For
    each={[
      "Ada Lovelace",
      "Grace Hopper",
      "Alan Turing",
      "Nguyễn Văn An",
      "Linus",
      "Katherine Johnson",
    ]}
  >
    {(name) => <Avatar name={name} />}
  </For>
</Box>;
```

`maxInitials` đặt số chữ cái (mặc định 2).

### Placeholder và ảnh lỗi

Không có tên, một icon người trên nền `colors.muted` đứng thay; `placeholder` để bạn tự vẽ (một chiếc TV cho thiết bị, một toà nhà cho công ty). Ảnh không tải được thì quay về chữ viết tắt:

<tv-preview name="component/avatar/placeholder"></tv-preview>

```tsx
<Box direction="row" gap={40}>
  <Avatar />
  <Avatar placeholder={<Icon icon={tv} size={48} tone="muted" />} />
  <Avatar name="Grace Hopper" src="/images/missing.jpg" />
</Box>;
```

### Kích thước

`size` là `"sm"` (64), `"md"` (96, mặc định), `"lg"` (144), `"xl"` (192) hoặc số pixel bất kỳ. Chữ viết tắt co giãn theo:

<tv-preview name="component/avatar/sizes"></tv-preview>

```tsx
<Box direction="row" gap={40} align="center">
  <Avatar name="Ada Lovelace" src={ada} size="sm" />
  <Avatar name="Ada Lovelace" src={ada} size="md" />
  <Avatar name="Ada Lovelace" src={ada} size="lg" />
  <Avatar name="Ada Lovelace" src={ada} size="xl" />
  <Avatar name="Ada Lovelace" size={240} />
</Box>;
```

### Hình dạng và viền

`radius` tạo hình vuông bo góc (một kênh, một app); `border` thay cho viền 2 px `colors.border`:

<tv-preview name="component/avatar/shape"></tv-preview>

```tsx
<Box direction="row" gap={40} align="center">
  <Avatar name="Alan Turing" src={alan} size="lg" radius={theme.radius.lg} />
  <Avatar name="Alan Turing" size="lg" radius={theme.radius.lg} />
  <Avatar
    name="Alan Turing"
    src={alan}
    size="lg"
    border={{ width: 4, color: theme.colors.ring }}
  />
</Box>;
```

### Nhóm

`AvatarGroup` vẽ `items` (`{ name?, src? }`) thành một hàng, mỗi cái chồng lên cái trước và có vòng màu nền bao quanh. `limit` hiện bấy nhiêu cái và đếm phần còn lại trong một `+n`; `overlap` đặt độ chồng (mặc định một phần tư kích thước):

<tv-preview name="component/avatar/group"></tv-preview>

```tsx
<Box direction="column" gap={48}>
  <AvatarGroup items={people} />
  <AvatarGroup items={people} limit={3} size="sm" />
  <AvatarGroup
    items={[
      { name: "Ada Lovelace" },
      { name: "Grace Hopper" },
      { name: "Alan Turing" },
    ]}
    size="lg"
    overlap={48}
  />
</Box>;
```

### Chọn hồ sơ

Màn hình "Ai đang xem?": mỗi hồ sơ là một focusable tròn phóng to và có viền khi focus, với avatar bên trong và tên bên dưới. `label` của focusable là tên người đó:

<tv-preview name="component/avatar/profiles"></tv-preview>

```tsx
function Profile(props: { name: string; src?: string; onPress: () => void }) {
  const theme = useTheme();
  return (
    <Box direction="column" gap={24} align="center" width={192}>
      <Focusable
        label={props.name}
        onPress={props.onPress}
        width={192}
        height={192}
        style={{
          radius: 96,
          scale: 1,
          border: { width: 0, color: theme.colors.ring },
          $focus: {
            scale: theme.focus.scale,
            border: { width: theme.focus.ringWidth, color: theme.colors.ring },
          },
        }}
        transition={{ scale: { duration: theme.motion.duration } }}
      >
        <Avatar name={props.name} src={props.src} size="xl" />
      </Focusable>
      <Text>{props.name.split(" ")[0]}</Text>
    </Box>
  );
}

<List autofocus gap={56}>
  <For each={profiles}>
    {(p) => <Profile name={p.name} src={p.src} onPress={() => signIn(p)} />}
  </For>
</List>;
```

### Nhóm trong một control

Một nhóm không nói gì với trình đọc màn hình. `avatarGroupLabel(names, limit)` từ `@tvui-kit/core` tạo câu cho control chứa nó: `"Ada Lovelace, Grace Hopper, Alan Turing and 2 more"`. Ở đây vòng viền lấy màu của nút để các avatar nổi lên trên nó:

<tv-preview name="component/avatar/groupLabel"></tv-preview>

```tsx
const names = watching.map((p) => p.name);

<Focusable
  autofocus
  label={`Watch party: ${avatarGroupLabel(names, 3)}`}
  style={row}
>
  <AvatarGroup
    items={watching}
    limit={3}
    size="sm"
    ring={{ width: 4, color: theme.colors.surface }}
  />
  <Text>Watch party</Text>
</Focusable>;
```

## Props

### `Avatar`

Mọi prop của [Avatar base](/base/avatar) trừ `scheme`, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `src` | `string` | | Ảnh. |
| `name` | `string` | | Chữ viết tắt của nó hiện khi không có ảnh, và quyết định màu. |
| `size` | `"sm" \| "md" \| "lg" \| "xl" \| number` | `"md"` | 64, 96, 144 hoặc 192 pixel, hoặc kích thước bất kỳ. |
| `maxInitials` | `number` | `2` | Số chữ viết tắt. |
| `placeholder` | `Element` | icon người | Hiện khi không có ảnh và không có tên. |
| `radius` | `number` | nửa kích thước | Bo góc: mặc định là hình tròn. |
| `border` | `Border` | 2 px `colors.border` | Viền. |
| `color` | `Color` | từ tên | Nền phía sau chữ viết tắt. |
| `textColor` | `Color` | từ tên | Màu chữ viết tắt. |
| `onStatusChange` | `(status: ImageStatus) => void` | | Trạng thái của ảnh. |

### `AvatarGroup`

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `items` | `AvatarItem[]` | bắt buộc | `{ name?, src? }` cho mỗi avatar. |
| `limit` | `number` | tất cả | Hiện nhiều nhất bấy nhiêu, và một `+n` cho phần còn lại. |
| `size` | `"sm" \| "md" \| "lg" \| "xl" \| number` | `"md"` | Kích thước mỗi avatar. |
| `overlap` | `number` | một phần tư kích thước | Độ chồng của mỗi avatar lên cái trước. |
| `ring` | `Border` | 4 px `colors.background` | Tách mỗi avatar khỏi cái phía sau. |

## Trạng thái

| Trạng thái | Giao diện |
| --- | --- |
| ảnh đã tải | Ảnh trong hình tròn, có viền. |
| không có ảnh, đang tải hoặc lỗi | Chữ viết tắt trên màu của tên, hoặc placeholder trên `colors.muted`. |

## Focus và phím remote

Avatar không nhận focus. Trong màn hình chọn hồ sơ, mỗi focusable bao quanh avatar nhận OK; một [List](/components/list) nằm ngang di chuyển giữa chúng bằng Trái và Phải.

## Chuột và con trỏ

Avatar không nhận input con trỏ; focusable bao quanh nó nhận: hover sẽ focus nó, click hoặc chạm sẽ bấm nó.

## Trợ năng

Avatar không được đọc. Hãy nêu tên người trong label của control chứa avatar, và dùng `avatarGroupLabel` cho một nhóm. Avatar trang trí cạnh một cái tên hiển thị không cần gì.

## Adapter

Chữ viết tắt và placeholder là box và text nên chạy trên mọi adapter. Ảnh cần host component `Image` của adapter: với `@tvui-kit/adapter-solidtv`, đó là module `image` (`createRendererWith([image])`). Không có nó, mọi avatar hiện chữ viết tắt.

## Theme token

`colors.border` (viền), `muted`, `mutedForeground` (placeholder, `+n`), `background` (vòng của nhóm; độ sáng của nó chọn màu chữ viết tắt cho theme tối hay sáng); `typography.fontFamily`.
