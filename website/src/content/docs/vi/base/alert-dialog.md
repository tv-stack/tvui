---
title: Alert Dialog
description: Một dialog không style cho câu hỏi cần trả lời, được đọc lên ngay, không đóng khi nhấn bên ngoài.
group: Base
order: 17
---

`AlertDialog` là một [Dialog](/base/dialog) cho câu hỏi phải được trả lời trước mọi việc khác: xóa, đăng xuất, rời đi. Nó khác ở hai giá trị mặc định: một lần nhấn bên ngoài không đóng nó (`closeOnPressOutside` là `false`), và tiêu đề cùng mô tả của nó được đọc lên ngay lập tức, ngắt những gì đang được đọc (`urgent` là `true`). Back vẫn đóng nó, như một lần hủy. Bạn cho nó giao diện và các nút; hãy đặt lựa chọn an toàn trước và cho nó nhận focus.

## Import

```tsx
import { AlertDialog, useOverlay, type AlertDialogProps } from "@tvui-kit/base";
```

## Cách dùng

<tv-preview name="base/alert-dialog/usage"></tv-preview>

```tsx
function Answer(props: {
  children: string;
  onPress: () => void;
  autofocus?: boolean;
}) {
  const dialog = useOverlay();
  return (
    <Button
      autofocus={props.autofocus}
      label={props.children}
      onPress={() => (props.onPress(), dialog.close())}
    >
      <Text>{props.children}</Text>
    </Button>
  );
}

<AlertDialog
  title="Delete this profile?"
  description="Its watch history and lists are removed."
  width={760}
  onClose={(reason) => reason !== "close" && setAnswer(`Dismissed (${reason})`)}
  trigger={(dialog) => (
    <Button label="Delete profile" onPress={dialog.open}>
      <Text>Delete profile</Text>
    </Button>
  )}
>
  <Text>Delete this profile?</Text>
  <List gap={24}>
    <Answer autofocus onPress={() => setAnswer("Kept")}>
      Cancel
    </Answer>
    <Answer onPress={() => setAnswer("Deleted")}>Delete</Answer>
  </List>
</AlertDialog>;
```

`onClose(reason)` phân biệt một câu trả lời (`"close"`, từ một nút) với Back (`"back"`).

## Props

Mọi prop của [Dialog](/base/dialog#props), với các giá trị mặc định sau được đổi:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `closeOnPressOutside` | `boolean` | `false` | Một lần nhấn bên ngoài không làm gì. |
| `urgent` | `boolean` | `true` | Tiêu đề và mô tả được đọc lên ngay lập tức. |

## Trạng thái

Như [Dialog](/base/dialog#trạng-thái).

## Focus và phím remote

Như [Dialog](/base/dialog#focus-và-phím-remote): các phím mũi tên ở bên trong, Back đóng nó với `"back"` trừ khi `closeOnBack` là `false`, và focus quay lại khi nó đóng. Đặt `autofocus` cho nút an toàn, để một lần bấm **OK** lỡ tay không gây hại.

## Chuột và con trỏ

Lần nhấn và rê chuột chỉ tới nội dung của nó; lần nhấn bên ngoài bị bỏ qua trừ khi đặt `closeOnPressOutside`.

## Cảm ứng

Chạm bên trong tới nội dung của nó; chạm bên ngoài bị bỏ qua.

## Trợ năng

Tiêu đề và mô tả được đọc lên ngay lập tức, ngắt lời, rồi nút đang có focus tự đọc tên mình. Hãy viết tiêu đề thành câu hỏi và các nút thành câu trả lời (`"Delete"`, không phải `"Yes"`).

## Adapter

Như [Dialog](/base/dialog#adapter): `Overlay` và `FocusScope`.

## Theme token

Không có.
