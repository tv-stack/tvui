---
title: Toggle
description: Trạng thái được bấm hoặc không được bấm, nền tảng cho switch và checkbox.
group: Base
order: 12
---

`Toggle` là một nút hai trạng thái chưa có style: Enter chuyển nó qua lại giữa được bấm và không được bấm. `createToggle` là cùng trạng thái đó nhưng không kèm phần tử nào, để bạn tự xây switch hoặc checkbox của riêng mình trên [Button](/base/button).

## Import

```tsx
import { Toggle, createToggle, type ToggleStateProps } from "@tvui-kit/base";
```

## Cách dùng

Ở dạng uncontrolled, toggle tự giữ trạng thái của nó:

<tv-preview name="base/toggle/uncontrolled"></tv-preview>

```tsx
<Toggle
  label="Subtitles"
  defaultPressed={false}
  onPressedChange={(on) => player.setSubtitles(on)}
  width={80}
  height={40}
  style={{ color: "#262626ff", $pressed: { color: "#3b82f6ff" } }}
/>;
```

Ở dạng controlled, nơi sở hữu sẽ giữ trạng thái:

<tv-preview name="base/toggle/controlled"></tv-preview>

```tsx
const [hdr, setHdr] = createSignal(true);

<Toggle
  label="HDR"
  pressed={hdr()}
  onPressedChange={setHdr}
  width={80}
  height={40}
/>;
```

Control của riêng bạn dựa trên `createToggle`:

<tv-preview name="base/toggle/custom"></tv-preview>

```tsx
function Star(props: ToggleStateProps & { label: string }) {
  const [on, toggle] = createToggle(props);
  return (
    <Button
      label={`${props.label}, ${on() ? "favourite" : "not favourite"}`}
      onPress={toggle}
      width={48}
      height={48}
    >
      <Box width={48} height={48} color={on() ? "#facc15ff" : "#404040ff"} />
    </Button>
  );
}
```

## Props

`Toggle` nhận mọi prop của [Button](/base/button) trừ `onPress`, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `pressed` | `boolean` | | Trạng thái controlled. Khi được đặt, toggle chỉ thay đổi khi bạn cập nhật nó từ `onPressedChange`. |
| `defaultPressed` | `boolean` | `false` | Trạng thái ban đầu khi uncontrolled. |
| `onPressedChange` | `(pressed: boolean) => void` | | Được gọi với trạng thái tiếp theo mỗi lần bấm. |
| `label` | `string` | | Được đọc lên cùng với trạng thái. |
| `disabled` | `boolean` | `false` | Giống như ở Button: bỏ qua Enter, hover và click, và bị bỏ qua khi điều hướng. |

### `createToggle(props)`

Nhận `ToggleStateProps` (`pressed`, `defaultPressed`, `onPressedChange`) và trả về `[pressed, toggle]`: một accessor cho trạng thái hiện tại và một hàm để đảo trạng thái. Hãy gọi nó bên trong một component. Bản thân phần logic là `toggleState` trong `@tvui-kit/core`, không dính tới Solid, dành cho các adapter dựng giao diện mà không dùng Solid.

## Trạng thái

| Trạng thái | Khi nào |
| --- | --- |
| `$pressed` | Toggle đang được bấm. |
| `$disabled` | `disabled` là true. |
| `$focus` | Toggle đang có focus. |

## Focus và phím remote

- **Enter** đảo trạng thái và gọi `onPressedChange`.
- Các phím mũi tên chỉ di chuyển focus bên trong một [List](/base/list).
- Toggle bị vô hiệu hóa sẽ bị bỏ qua khi điều hướng.

## Chuột và con trỏ

Khi [`usePointer`](/base/pointer) đang chạy:

- **Rê chuột** gán `$hover` cho toggle; focus vẫn ở chỗ cũ. Click chuyển focus tới nó và đổi trạng thái.
- **Click** đảo trạng thái và gọi `onPressedChange`, cùng con đường với Enter.
- **Bị vô hiệu hóa:** toggle bị vô hiệu hóa bỏ qua hover và click.
- **Tắt con trỏ:** con trỏ tắt cho tới khi ứng dụng gọi [`usePointer`](/base/pointer); `usePointer({ enabled: false })` hoặc một accessor `enabled` sẽ tắt nó trên toàn ứng dụng. Không có công tắc riêng cho từng component: chỉ component bị vô hiệu hóa mới nằm ngoài tầm với của con trỏ.

## Trợ năng

Khi nhận focus, trình đọc màn hình đọc nhãn và trạng thái: `"Subtitles, off"` hoặc `"Subtitles, on"`. Nếu không có `label` thì không có gì được đọc lên.

## Adapter

Chạy được trên mọi adapter: nó là một [Button](/base/button) có thêm trạng thái `$pressed`, và không cần gì thêm từ adapter.

## Theme token

Không có.
