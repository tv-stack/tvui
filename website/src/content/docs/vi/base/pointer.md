---
title: Pointer
description: Bật nhập liệu bằng chuột, Magic Remote và cảm ứng cho mọi component.
group: Base
order: 14
---

`usePointer` bật nhập liệu bằng con trỏ cho toàn bộ ứng dụng: LG Magic Remote, chuột trên máy tính, trackpad hoặc cảm ứng. Adapter cung cấp tính năng này: `@tvui-kit/adapter-solidtv` chạy `useMouse` của @solidtv/solid, hàm kiểm tra va chạm (hit-test) trên cây node, và mọi component của tvui đều được xây dựng để hoạt động với nó. Remote vẫn hoạt động y như trước; con trỏ chỉ là một cách khác để di chuyển cùng một focus.

## Import

```tsx
import { usePointer } from "@tvui-kit/base";
// or, with the styled kit:
import { usePointer } from "@tvui-kit/component";
```

## Cách dùng

Gọi hàm này một lần, gần gốc ứng dụng. Với `@tvui-kit/adapter-solidtv`, hãy gọi sau `useFocusManager` của @solidtv/solid:

```tsx
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { useFocusManager } from "@solidtv/solid/primitives";
import { usePointer } from "@tvui-kit/component";

const { render } = createRenderer();

render(() => {
  useFocusManager();
  usePointer();
  return <Home />;
});
```

Bật và tắt khi ứng dụng đang chạy, ví dụ từ một mục cài đặt:

```tsx
const [pointerOn, setPointerOn] = createSignal(true);

usePointer({ enabled: pointerOn });
```

## Tùy chọn

| Tùy chọn | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `enabled` | `boolean \| () => boolean` | `true` | `false` tắt con trỏ cho toàn bộ ứng dụng. Một accessor sẽ bật và tắt con trỏ theo giá trị của nó; khi tắt, không có listener con trỏ nào được gắn. |
| `root` | `HostNode` | node gốc của ứng dụng | Node mà con trỏ hit-test trong cây con của nó, lấy từ một `ref` (một `ElementNode` với adapter-solidtv). |
| `throttle` | `number` | `100` | Khi con trỏ di chuyển, tối đa một lần hover trong mỗi khoảng bấy nhiêu mili giây. |
| `respectClipping` | `boolean` | `false` | Hit-test cả các phần tử con được vẽ ra ngoài biên của phần tử cha. Chỉ box có `clip` mới cắt bỏ cây con của nó. |

## Con trỏ làm gì

- **Rê chuột** chuyển focus tới component nhận focus được nằm dưới con trỏ: cũng là focus mà remote di chuyển, với cùng style `$focus` và cùng thông báo. Focus và hover không bao giờ lệch nhau. Trong một [List](/base/list), rê chuột lên một mục cũng biến nó thành mục `selected` của danh sách.
- **Click** bấm component dưới con trỏ, đi qua đúng con đường của phím Enter: một [Button](/base/button) gọi `onPress`, một [Toggle](/base/toggle), [Switch](/components/switch) hoặc [Checkbox](/components/checkbox) đổi trạng thái. Một cú chạm trên màn hình cảm ứng cũng là một cú click.
- **Nhấn và kéo** tới component nhận chúng, như [Input](/base/input): kéo để chọn văn bản, chạm để chỉnh sửa, nhấn giữ để chọn một từ. Ở những chỗ khác, vuốt vẫn cuộn trang như thường.
- **Con lăn** gửi các phím mũi tên tới thứ đang có focus, nên nó cuộn danh sách y như remote. Lăn xuống và lăn lên là Down và Up; lăn ngang hoặc vuốt trên trackpad là Right và Left. Các sự kiện con lăn trong vòng 250 ms được gộp thành một bước. Một danh sách có [Scroll Bar](/base/scroll-bar) (và `scroll` của adapter) nhận con lăn phía trên nó trước và cuộn theo từng điểm ảnh.
- Component **bị vô hiệu hóa** không bị con trỏ chạm tới: rê chuột lên nó thì focus vẫn giữ nguyên chỗ cũ, và click vào nó không làm gì cả.
- Node có `alpha` bằng 0 cũng không bị chạm tới.

## Tắt con trỏ

- **Toàn ứng dụng:** không gọi `usePointer`, hoặc truyền `enabled: false` (hay một accessor trả về `false`).
- **Từng component:** không có công tắc riêng cho từng component. Rê chuột sẽ focus vào bất kỳ component nhận focus được nào dưới con trỏ; một component chỉ ra khỏi tầm với của con trỏ khi nó bị vô hiệu hóa.

## Adapter

`usePointer` gọi `usePointer` của adapter. Với `@tvui-kit/adapter-solidtv`, đó là `useMouse` của @solidtv/solid cộng thêm việc coi lăn ngang là Left và Right, và một lớp theo dõi các lần nhấn bằng chuột và cảm ứng cho `Focusable` có `onPointerDown`; nó cần `useFocusManager` đang chạy. Adapter kiểm thử chỉ ghi lại các tùy chọn và không làm gì khác.

## Trợ năng

Con trỏ không thay đổi gì đối với trình đọc màn hình: rê chuột lên một component sẽ focus vào nó, và focus là thứ được đọc lên.

## Theme token

Không có. Khi hover sẽ hiện style focus, nên các token `focus` của [theme](/components/theme) cũng định style cho hover.
