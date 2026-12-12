---
title: Alert
description: Một thông báo chưa có style, được đọc khi xuất hiện, đóng bằng Back và có thể tự đóng.
group: Base
order: 20
---

`Alert` là một thông báo chưa có style: một tin nhắn cần người dùng chú ý (bản cập nhật đã sẵn sàng, thanh toán thất bại, một mục đã được lưu), hiển thị trong bố cục chứ không đè lên nó. Nó được đọc khi xuất hiện. `AlertAction` là một Button bên trong nó: Back trên một action đóng alert, và `closes` khiến việc bấm cũng đóng nó. Với `duration`, nó tự đóng, và việc đếm ngược chờ trong lúc người dùng ở trên một action của nó. `createAlert` là trạng thái không kèm phần tử nào, cho một alert theo kiểu của riêng bạn.

## Import

```tsx
import {
  Alert,
  AlertAction,
  createAlert,
  useAlert,
  type AlertCloseReason,
} from "@tvui-kit/base";
```

## Cách dùng

Một alert là một [Box](/base/host#box): sắp xếp tin nhắn và các action như bạn muốn. Đặt các action trong một [List](/base/list) để remote di chuyển giữa chúng. Bấm OK trên Restart hoặc Later, hoặc Back trên một trong hai, rồi bấm Show again:

<tv-preview name="base/alert/usage"></tv-preview>

```tsx
const [open, setOpen] = createSignal(true);

<Alert
  open={open()}
  onOpenChange={setOpen}
  label="Update ready. Restart to install version 2.4."
  direction="column"
  align="start"
  gap={20}
  padding={28}
  color="#171717ff"
  border={{ width: 2, color: "#404040ff" }}
  radius={12}
>
  <Text fontSize={28}>Update ready. Restart to install version 2.4.</Text>
  <List gap={16} autofocus>
    <AlertAction label="Restart" closes onPress={restart} style={look}>
      <Text fontSize={28}>Restart</Text>
    </AlertAction>
    <AlertAction label="Later" closes style={look}>
      <Text fontSize={28}>Later</Text>
    </AlertAction>
  </List>
</Alert>;
```

Không có `open`, alert không được điều khiển: nó hiện ngay từ đầu (`defaultOpen`) và tự ẩn khi đóng. Có `open`, nó chỉ báo qua `onOpenChange` và `onClose`, và bạn quyết định. Không có gì được vẽ khi nó đóng, nên chỗ nó chiếm trả lại cho bố cục; hãy giữ một chiều cao cố định quanh nó nếu bố cục không được xê dịch.

### Tự đóng

Với `duration`, alert đóng sau ngần ấy mili giây trên màn hình, cho một tin nhắn thoáng qua như "Saved". Việc đếm ngược tạm dừng khi một action của nó có focus hoặc con trỏ, để người dùng vẫn kịp tới Undo, và chạy tiếp khi họ rời đi. Bấm Save, rồi di chuyển tới Undo hoặc đi chỗ khác:

<tv-preview name="base/alert/duration"></tv-preview>

```tsx
<Alert
  open={open()}
  onOpenChange={setOpen}
  duration={4000}
  label="Saved to your list"
  direction="row"
  align="center"
  gap={24}
>
  <Text fontSize={28}>Saved to your list</Text>
  <AlertAction label="Undo" closes onPress={undo} style={look}>
    <Text fontSize={28}>Undo</Text>
  </AlertAction>
</Alert>;
```

### Vì sao nó đóng

`onClose` nhận lý do: `"action"` (một action có `closes`), `"back"` (Back hoặc Escape trên một action), `"timeout"` (hết `duration`) hoặc `"close"` (`close()` từ `useAlert`):

```tsx
<Alert
  duration={5000}
  onClose={(reason) => reason === "timeout" && log("missed")}
>
  …
</Alert>;
```

### Alert của riêng bạn

`createAlert(props)` cho trạng thái của một alert mà không vẽ gì: `open()`, `close(reason)`, `hold(key, on)` để tạm dừng đếm ngược và `dismissible()`. Bên trong một `Alert`, `useAlert()` trả về cùng trạng thái đó, nên bất kỳ control nào của bạn cũng có thể đóng nó:

```tsx
function CloseLink() {
  const alert = useAlert();
  return <Button onPress={() => alert?.close()}>…</Button>;
}
```

## Props

### Alert

Mọi prop của [`Box`](/base/host#box), cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `open` | `boolean` | | Hiển thị được điều khiển. Khi đặt, alert chỉ đóng qua `onOpenChange`. |
| `defaultOpen` | `boolean` | `true` | Hiển thị ban đầu khi không được điều khiển. Đọc một lần. |
| `onOpenChange` | `(open: boolean) => void` | | Được gọi với `false` khi alert muốn đóng. |
| `onClose` | `(reason: AlertCloseReason) => void` | | Được gọi với lý do khi nó muốn đóng. |
| `duration` | `number` | | Tự đóng sau ngần ấy mili giây trên màn hình. Tạm dừng khi một action có focus hoặc con trỏ. |
| `dismissible` | `boolean` | `true` | Back hoặc Escape trên một action sẽ đóng nó. |
| `label` | `string` | | Được đọc mỗi lần alert xuất hiện. |
| `assertive` | `boolean` | `false` | Ngắt lời trình đọc màn hình, cho một alert khẩn. |

### AlertAction

Mọi prop của [Button](/base/button#props), cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `closes` | `boolean` | `false` | Đóng alert sau `onPress`, với lý do `"action"`. |

Bên ngoài một alert, `AlertAction` là một Button bình thường.

### createAlert và useAlert

| Tên | Kiểu | Mô tả |
| --- | --- | --- |
| `createAlert(props)` | `(props: AlertStateProps) => AlertState` | Trạng thái của một alert, cho alert của riêng bạn. Gọi trong lúc setup. |
| `useAlert()` | `() => AlertState \| null` | Alert bao quanh nơi gọi, hoặc `null`. |
| `state.open` | `() => boolean` | Nó có đang hiện không. |
| `state.close` | `(reason?: AlertCloseReason) => void` | Yêu cầu nó đóng (mặc định `"close"`). |
| `state.hold` | `(key: object, on: boolean) => void` | Tạm dừng đếm ngược khi còn key nào giữ nó. |
| `state.dismissible` | `() => boolean` | Back có đóng nó không. |

## Trạng thái

| Trạng thái | Giao diện |
| --- | --- |
| mở | Được vẽ, và đọc `label`. |
| đóng | Không vẽ gì. |
| đang đếm ngược | Không đổi; việc đếm ngược không có giao diện riêng. |
| tạm dừng | Khi một action có focus hoặc con trỏ. |

## Focus và phím remote

- Bản thân alert không nhận focus; các action của nó nhận. Đặt `autofocus` cho List chứa action với một alert mà người dùng phải trả lời, và bỏ nó đi với một alert thoáng qua, để focus ở lại chỗ người dùng đang ở.
- Trái và Phải (hoặc Lên và Xuống) di chuyển giữa các action, như trong mọi [List](/base/list).
- OK bấm action đang có focus. Với `closes`, alert đóng sau `onPress`.
- Back hoặc Escape trên một action đóng alert (`"back"`), trừ khi `dismissible={false}`. Back ở chỗ khác đi tiếp tới màn hình như thường lệ.
- Khi một alert đang giữ focus đóng lại, hãy chuyển focus tới chỗ hợp lý (control đã mở nó, hoặc mục kế tiếp).

## Chuột và con trỏ

Với [`usePointer`](/base/pointer), một action hoạt động như mọi Button: hover vào sẽ đánh dấu nó và, với `hover` của adapter, tạm dừng đếm ngược, click sẽ chuyển focus tới nó và bấm nó. Chạm trên màn hình cảm ứng cũng bấm nó.

## Trợ năng

- `label` được đọc mỗi lần alert mở, xếp hàng sau thứ đang được đọc. Đặt `assertive` cho một lỗi cần ngắt lời.
- Đặt tên mỗi action theo việc nó làm (`"Restart"`, `"Undo"`), không phải `"OK"`.
- Cho một alert tự đóng đủ thời gian để được đọc: 4 giây trở lên, và lâu hơn với văn bản dài. Việc đếm ngược chờ khi người dùng ở trên nó.
- Đừng dùng alert cho một câu hỏi chặn cả màn hình; hãy dùng dialog.

## Adapter

Hoạt động trên mọi adapter: một box, các nút, announcer và timer.

## Theme token

Không có: truyền giao diện qua props. [Alert có style](/components/alert) dùng theme.
