---
title: Button
description: Một control chưa có style, nhận được focus và được kích hoạt bằng Enter.
group: Base
order: 11
---

`Button` là hành vi của một nút bấm mà không kèm giao diện nào. Nó là một [Focusable](/base/host#focusable) gọi `onPress` khi đang có focus và phím Enter của remote được bấm, hoặc khi được click bằng con trỏ; nó rời khỏi việc điều hướng bằng focus và con trỏ khi bị vô hiệu hóa, và báo nhãn của nó cho trình đọc màn hình. Kích thước, màu sắc và style khi có focus là bất cứ props nào bạn truyền vào.

## Import

```tsx
import { Button } from "@tvui-kit/base";
```

## Cách dùng

<tv-preview name="base/button/usage"></tv-preview>

```tsx
<Button
  label="Play"
  onPress={() => player.play()}
  width={240}
  height={64}
  direction="row"
  justify="center"
  align="center"
  style={{
    color: "#262626ff",
    alpha: 1,
    $focus: { color: "#3b82f6ff" },
    $disabled: { alpha: 0.4 },
  }}
>
  <Text fontSize={30} color="#fafafaff">
    Play
  </Text>
</Button>;
```

## Props

`Button` nhận mọi prop của [Box](/base/host#box) (vị trí, kích thước, bố cục, màu, `style`, `states`, `transition`, `ref`), cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `onPress` | `() => void` | | Được gọi khi nút đang có focus và Enter được bấm, và khi nút được click (xem [Chuột và con trỏ](#chuột-và-con-trỏ)). Hàm chạy bên ngoài mọi reactive owner, nên có thể set signal. |
| `disabled` | `boolean` | `false` | Bỏ qua Enter, hover và click, bị bỏ qua khi điều hướng trong [List](/base/list) và bởi con trỏ, và đặt trạng thái `$disabled`. |
| `label` | `string` | | Được gửi tới trình đọc màn hình khi nút nhận focus. |
| `autofocus` | `boolean` | `false` | Nhận focus khi được mount. |
| `onFocusChange` | `(focused: boolean) => void` | | Được gọi với `true` khi nút nhận focus và `false` khi mất focus. |

Với `@tvui-kit/adapter-solidtv`, các hàm xử lý riêng của @solidtv/solid cũng được chuyển xuống (không dùng chung được): `onEnter` bạn truyền vào chạy trước và tiêu thụ phím Enter khi trả về `true`; `onMouseClick` chạy trước khi bấm.

## Trạng thái

| Trạng thái | Khi nào |
| --- | --- |
| `$focus` | Nút đang có focus (do focus engine của adapter đặt). |
| `$disabled` | `disabled` là true. |

Định style cho một trạng thái bằng một key bắt đầu với `$` trong `style`, ví dụ `style={{ border: { width: 0, color: ring }, $focus: { border: { width: 4, color: ring } } }}`. Với mỗi key mà một trạng thái đặt, hãy cho nó một giá trị cơ bản trong cùng `style` (ở đây là `border` với width 0): khi rời trạng thái, key được khôi phục từ đó, còn key không có giá trị cơ bản sẽ giữ giá trị của trạng thái.

## Focus và phím remote

- **Enter** gọi `onPress` và bị tiêu thụ, nên không lan lên các phần tử cha. Khi bị vô hiệu hóa, Enter không làm gì nhưng vẫn bị tiêu thụ.
- **Các phím mũi tên** không do nút xử lý: hãy đặt các nút trong một [List](/base/list) để di chuyển giữa chúng.
- Nút bị vô hiệu hóa sẽ bị bỏ qua khi điều hướng danh sách.

## Chuột và con trỏ

Khi [`usePointer`](/base/pointer) đang chạy (LG Magic Remote, chuột, cảm ứng):

- **Rê chuột** gán `$hover` cho nút (dưới một theme, là giao diện hover của theme) và để focus ở chỗ cũ; không đọc gì lên.
- **Click** chuyển focus tới nút (nút nhận `$focus` và đọc nhãn của nó, giống như khi remote di chuyển tới đó) và gọi `onPress`, cùng con đường với Enter.
- **Bị vô hiệu hóa:** con trỏ không chạm tới nút bị vô hiệu hóa. Rê chuột lên nó không hiện gì; click vào nó không làm gì cả.
- **Tắt con trỏ:** con trỏ tắt cho tới khi ứng dụng gọi [`usePointer`](/base/pointer); `usePointer({ enabled: false })` hoặc một accessor `enabled` sẽ tắt nó trên toàn ứng dụng. Không có công tắc riêng cho từng component: chỉ component bị vô hiệu hóa mới nằm ngoài tầm với của con trỏ.

## Trợ năng

Khi nút nhận focus, trình đọc màn hình đọc `label`. Nếu không có `label` thì không có gì được đọc cho nút đó, vì vậy hãy luôn đặt nhãn khi nút chỉ hiển thị một biểu tượng.

## Adapter

Chạy được trên mọi adapter. Với `@tvui-kit/adapter-solidtv`, nút là một `<view>`: `disabled` đặt `skipFocus` của @solidtv/solid, `label` đặt `announce` của nó, và `onPress` chạy từ `onEnter` và `onMouseClick`.

## Theme token

Không có. `Button` không đọc theme nào; [Button](/components/button) có style trong `@tvui-kit/component` mới đọc theme.
