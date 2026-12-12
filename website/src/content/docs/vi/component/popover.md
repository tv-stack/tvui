---
title: Popover
description: Một bảng có style mở ra cạnh nút đã mở nó, cho các lựa chọn nhanh và thông tin chi tiết.
group: Component
order: 29
---

`Popover` là một bảng nhỏ mở ra cạnh thứ đã mở nó, phía trên ứng dụng, mà không làm tối ứng dụng: danh sách các bản âm thanh dưới nút Audio, cài đặt hình ảnh nhanh, menu hành động cho một poster, vài dòng giải thích. Nó tự đặt mình ở phía bạn yêu cầu và lật sang phía bên kia khi màn hình không đủ chỗ. Nó được xây dựng trên [Popover](/base/popover) của base.

Trên TV, remote đi vào popover khi nó mở và ở lại đó; **Back** đóng nó và focus quay về nút của nó. Một cú click chuột hay chạm bên ngoài cũng đóng nó.

## Import

```tsx
import { Popover, useOverlay } from "@tvui-kit/component";
```

## Cách dùng

`trigger` vẽ nút của nó và nhận `open`, `close`, `toggle`, `openAt` và `opened`. Một lựa chọn bên trong đóng nó bằng `useOverlay()`:

<tv-preview name="component/popover/usage"></tv-preview>

```tsx
const [audio, setAudio] = createSignal("English");

function Choice(props: { children: string }) {
  const popover = useOverlay();
  return (
    <Button
      variant="ghost"
      width={392}
      onPress={() => (setAudio(props.children), popover.close())}
    >
      {props.children}
    </Button>
  );
}

<Popover
  title="Audio"
  trigger={(p) => <Button onPress={p.toggle}>Audio</Button>}
>
  <List orientation="vertical" gap={8}>
    {["English", "French", "Spanish", "Audio description"].map((a) => (
      <Choice>{a}</Choice>
    ))}
  </List>
</Popover>;
```

### Vị trí

`side` đặt nó ở dưới (mặc định), trên, trái hoặc phải nút của nó, và `align` căn mép đầu, giữa hoặc mép cuối của nó với nút (mặc định `"start"`). Khi phía đó không đủ chỗ, nó lật sang phía bên kia, rồi được giữ trong màn hình:

<tv-preview name="component/popover/placement"></tv-preview>

```tsx
<List gap={24}>
  <Popover
    side="bottom"
    align="start"
    trigger={(p) => <Button onPress={p.toggle}>bottom start</Button>}
  >
    <Text>Below, start edges lined up</Text>
  </Popover>
  <Popover
    side="top"
    align="end"
    trigger={(p) => <Button onPress={p.toggle}>top end</Button>}
  >
    <Text>Above, end edges lined up</Text>
  </Popover>
  <Popover
    side="right"
    align="center"
    trigger={(p) => <Button onPress={p.toggle}>right center</Button>}
  >
    <Text>To the right, centered</Text>
  </Popover>
</List>;
```

`offset` là khoảng cách tới nút (12), `margin` là khoảng trống nó giữ với các cạnh màn hình (24), và `flip={false}` giữ nguyên phía bạn yêu cầu.

### Cài đặt nhanh

Nội dung nào cũng được: công tắc, thanh trượt, một biểu mẫu ngắn. `closeButton` thêm một nút × cạnh tiêu đề:

<tv-preview name="component/popover/quickSettings"></tv-preview>

```tsx
<Popover
  title="Picture"
  closeButton
  trigger={(p) => <Button onPress={p.toggle}>Picture</Button>}
>
  <List orientation="vertical" gap={8}>
    <Switch label="HDR" defaultPressed />
    <Switch label="Motion smoothing" />
  </List>
</Popover>;
```

### Menu ngữ cảnh

`openAt(x, y)` mở nó tại một điểm trên stage thay vì cạnh trigger: chỗ một cú click chuột phải (hoặc nhấn giữ phím menu) xảy ra. Với remote, **OK** mở cùng menu đó bên cạnh poster:

<tv-preview name="component/popover/contextMenu"></tv-preview>

```tsx
<Popover
  width={360}
  trigger={(p) => (
    <Focusable
      label="The Expanse poster"
      width={240}
      height={340}
      onPress={() => p.open()}
      onContextMenu={(e) => (p.openAt(e.x, e.y), true)}
    >
      <Poster />
    </Focusable>
  )}
>
  <List orientation="vertical" gap={8}>
    <Choice>Play</Choice>
    <Choice>Add to my list</Choice>
    <Choice>Details</Choice>
  </List>
</Popover>;
```

Click chuột phải cần module `rightClick` của adapter.

### Thông tin

Popover có thể chỉ chứa văn bản. Nội dung của nó vẫn nhận focus, nên **Back** đóng nó:

<tv-preview name="component/popover/info"></tv-preview>

```tsx
<Popover
  title="About HDR"
  width={560}
  trigger={(p) => <Button onPress={p.toggle}>What is HDR?</Button>}
>
  <Text width={512}>
    High dynamic range shows brighter highlights and deeper shadows on TVs that
    support it.
  </Text>
</Popover>;
```

### Controlled

`open` và `onOpenChange(open, reason)` giao quyền cho ứng dụng:

<tv-preview name="component/popover/controlled"></tv-preview>

```tsx
const [open, setOpen] = createSignal(false);

<Popover
  open={open()}
  onOpenChange={setOpen}
  title="Controlled"
  trigger={(p) => (
    <Button onPress={p.toggle}>{open() ? "Close" : "Open"}</Button>
  )}
>
  <Done />
</Popover>;
```

### Ranh giới

`boundary` là hình chữ nhật mà nó phải ở trong (mặc định là toàn bộ stage): một khung, một phần màn hình. Ở đây một popover yêu cầu phía bên phải vẫn ở trong khung bên trái:

<tv-preview name="component/popover/boundary"></tv-preview>

```tsx
<Popover
  side="right"
  boundary={{ x: 160, y: 120, width: 600, height: 840 }}
  margin={16}
  width={520}
  trigger={(p) => <Button onPress={p.toggle}>Kept in the pane</Button>}
>
  <Text width={472}>
    Without room on the right, it stays inside the left pane.
  </Text>
</Popover>;
```

`onPlacement({ x, y, side, arrow })` báo nó đã đặt ở đâu: phía sau khi lật và vị trí tâm của nút dọc theo cạnh của nó, để vẽ mũi tên.

### Tùy biến giao diện

Các prop Box trên popover tạo kiểu cho bảng của nó; `animated={false}` hiện nó mà không mờ dần:

<tv-preview name="component/popover/styling"></tv-preview>

```tsx
const theme = useTheme();

<Popover
  color={theme.colors.primary}
  border={{ width: 0, color: theme.colors.primary }}
  radius={theme.radius.sm}
  animated={false}
  trigger={(p) => <Button onPress={p.toggle}>Styled</Button>}
>
  <Text color={theme.colors.primaryForeground}>
    Primary fill, small corners.
  </Text>
</Popover>;
```

## Props

Mọi prop của [Popover base](/base/popover#props) đều được nhận, với những bổ sung sau:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `trigger` | `(control: PopoverTriggerControl) => Element` | | Vẽ thứ mở nó; `control` có `open()`, `close()`, `toggle()`, `openAt(x, y)` và `opened()`. |
| `title` | `string` | | Một tiêu đề ở trên cùng. |
| `closeButton` | `boolean` | `false` | Một nút × cạnh tiêu đề. |
| `side` | `"top" \| "bottom" \| "left" \| "right"` | `"bottom"` | Phía của nút mà nó mở ra. |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Cách nó căn với nút dọc theo phía đó. |
| `offset` | `number` | `12` | Khoảng cách giữa nó và nút. |
| `flip` | `boolean` | `true` | Sang phía bên kia khi phía này không đủ chỗ. |
| `boundary` | `{ x, y, width, height }` | stage | Hình chữ nhật mà nó ở trong. |
| `margin` | `number` | `24` | Khoảng trống giữ với các cạnh của ranh giới. |
| `width` | `number` | `480` | Chiều rộng; chiều cao theo nội dung. |
| `anchor` | `HostNode` | node đang có focus | Thứ mà nó mở ra bên cạnh. |
| `open`, `defaultOpen`, `onOpenChange` | | | Trạng thái mở controlled hoặc uncontrolled. |
| `closeOnBack`, `closeOnPressOutside` | `boolean` | `true` | Thứ đóng nó. |
| `onBeforeClose`, `onClose` | `(reason) => …` | | Như với [Dialog](/components/dialog#thay-đổi-chưa-lưu). |
| `onPlacement` | `(placement) => void` | | Nó đã đặt ở đâu: `{ x, y, side, arrow }`. |
| `animated` | `boolean` | `true` | Mờ dần vào và ra theo chuyển động của theme. |

## Trạng thái

| Trạng thái | Giao diện |
| --- | --- |
| mở | Một bảng tô `colors.surface`, viền 2px `colors.border`, góc `radius.lg`, đệm `spacing.md`, không có lớp phủ. |
| đang mở, đang đóng | Mờ dần trong `motion.duration` của theme. |

## Focus và phím remote

| Phím | Hành động |
| --- | --- |
| **OK** / **Enter** | Trên trigger: mở nó (hoặc đóng nó, với `toggle`). Bên trong: nhấn mục đang có focus. |
| **Up** / **Down** / **Left** / **Right** | Di chuyển bên trong popover; không bao giờ ra ngoài. |
| **Back** / **Escape** | Đóng nó; focus quay về trigger. |

## Chuột và con trỏ

Khi [`usePointer`](/base/pointer) đang chạy, rê chuột đánh dấu thứ nằm dưới con trỏ bên trong nó, click để chuyển focus và nhấn, và một cú click ở bất kỳ đâu bên ngoài sẽ đóng nó (trừ khi `closeOnPressOutside` là `false`). Click vào trigger khi nó đang mở sẽ đóng nó thay vì mở lại. Click chuột phải với `openAt` mở nó tại con trỏ.

## Cảm ứng

Một cú chạm nhấn một mục; chạm bên ngoài sẽ đóng nó.

## Trợ năng

Focus đi vào popover khi nó mở: `title` của nó được đọc lên (hoặc `announce`, cho popover không có tiêu đề), rồi mục đang có focus tự đọc tên mình. Khi nó đóng, focus quay về trigger, và trigger lại tự đọc tên mình.

## Adapter

Nó cần `Overlay`, `FocusScope` và `bounds` (vị trí của nút trên stage) từ adapter: các module `overlay` và `focusScope` của `@tvui-kit/adapter-solidtv` (bounds có sẵn). `rightClick` thêm click chuột phải cho `openAt`, `hover` báo khi con trỏ lướt qua một focusable (`onHover`).

## Theme token

`colors.surface`, `surfaceForeground`, `mutedForeground`, `border`, `ring`, `muted`; `typography.fontFamily`, `sm`, `md`, `lg`; `spacing.xs`, `sm`, `md`; `radius.sm`, `lg`, `full`; `focus.ringWidth`, `scale`; `motion.duration`, `easing`.
