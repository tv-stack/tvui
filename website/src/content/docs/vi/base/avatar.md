---
title: Avatar
description: Ảnh không style của một người hoặc một thứ, với chữ viết tắt từ tên khi không có ảnh, và một nhóm avatar.
group: Base
order: 42
---

`Avatar` vẽ một ảnh tròn của một người (hồ sơ, diễn viên, liên hệ) hoặc một thứ (kênh, đội). Không có ảnh, khi đang tải, và khi lỗi, nó hiện chữ viết tắt của `name` trên một màu chọn từ tên, nên một người giữ cùng một màu ở mọi nơi; không có cả tên thì hiện `placeholder`. `AvatarGroup` xếp nhiều avatar chồng lên nhau, phần còn lại gộp thành một avatar `+n`. Ảnh vẽ qua [Image](/base/image).

## Import

```tsx
import { Avatar, AvatarGroup } from "@tvui-kit/base";
```

## Cách dùng

<tv-preview name="base/avatar/usage"></tv-preview>

```tsx
<Box direction="row" gap={40} align="center">
  <Avatar name="Ada Lovelace" src="/images/person-1.jpg" size={120} />
  <Avatar name="Grace Hopper" size={120} />
  <Avatar name="Alan Turing" size={120} radius={24} fontSize={44} />
  <Avatar
    size={120}
    color="#404040ff"
    placeholder={<Text fontSize={48}>?</Text>}
  />
</Box>;
```

Avatar mặc định là hình tròn (`radius` bằng nửa kích thước); một `radius` của bạn biến nó thành hình vuông bo góc. `color` và `textColor` thay cho màu chọn từ tên.

### Một nhóm

<tv-preview name="base/avatar/group"></tv-preview>

```tsx
<AvatarGroup
  items={people}
  limit={4}
  size={96}
  ring={{ width: 4, color: "#0a0a0aff" }}
/>;
```

`items` là danh sách `{ name?, src? }`. `ring` vẽ một viền màu nền quanh mỗi avatar để phần chồng dễ nhìn; `renderAvatar` và `renderMore` để bạn tự vẽ avatar.

## Props

### Avatar

Mọi prop của [Box](/base/host#box) trừ `children`, `width` và `height`, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `src` | `string` | | Địa chỉ của ảnh. |
| `name` | `string` | | Tên: chữ viết tắt của nó hiện khi không có ảnh, và quyết định màu. |
| `size` | `number` | `96` | Rộng và cao, tính bằng pixel. |
| `maxInitials` | `number` | `2` | Số chữ viết tắt. |
| `placeholder` | `Element` | | Hiện khi không có ảnh và không có tên. |
| `textColor` | `Color` | từ tên | Màu chữ viết tắt. |
| `fontFamily` | `string` | | Font của chữ viết tắt. |
| `fontSize` | `number` | 40% của `size` | Cỡ chữ viết tắt. |
| `scheme` | `"dark" \| "light"` | `"dark"` | Chọn màu từ tên cho nền tối hay sáng. |
| `onStatusChange` | `(status: ImageStatus) => void` | | Trạng thái của ảnh, `"empty"` khi không có `src`. |

### AvatarGroup

Mọi prop của [Box](/base/host#box) trừ `children`, `width` và `height`, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `items` | `{ name?, src? }[]` | | Các avatar, theo thứ tự. |
| `limit` | `number` | tất cả | Hiện nhiều nhất bấy nhiêu; phần còn lại thành một avatar `+n`. |
| `size` | `number` | `96` | Kích thước mỗi avatar. |
| `overlap` | `number` | một phần tư `size` | Độ chồng của mỗi avatar lên cái trước. |
| `ring` | `{ width, color }` | | Một viền quanh mỗi avatar. |
| `renderAvatar` | `(item, size) => Element` | | Vẽ một avatar. |
| `renderMore` | `(more, size) => Element` | | Vẽ avatar `+n`. |
| `scheme` | `"dark" \| "light"` | `"dark"` | Như ở `Avatar`. |

### Hàm hỗ trợ

`@tvui-kit/core` chứa phần logic, cho avatar của riêng bạn:

| Hàm | Trả về |
| --- | --- |
| `initials(name, max?)` | `"AL"` cho `"Ada Lovelace"`; chữ cái của mọi hệ chữ. |
| `avatarColors(name, dark?)` | `{ background, foreground }`, giống nhau cho cùng một tên. |
| `avatarGroupLabel(names, limit?)` | `"Ada, Grace and 3 more"`, cho một label. |

## Focus và phím remote

Không có: avatar không nhận focus. Đặt nó trong một [Button](/base/button) để làm màn hình chọn hồ sơ.

## Chuột và con trỏ

Tự nó không có.

## Trợ năng

Avatar không được đọc. Hãy nêu tên người trong label của control chứa avatar; với một nhóm, `avatarGroupLabel` cho sẵn câu chữ.

## Adapter

Ảnh vẽ qua component `Image` tuỳ chọn của host contract (xem [Image](/base/image#adapter)); không có nó, chữ viết tắt được hiện.

## Theme token

Không có. [Avatar](/components/avatar) có style đọc theme.
