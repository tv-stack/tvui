---
title: Notification
description: Các toast có style báo điều vừa xảy ra ở một góc màn hình, rồi tự biến mất.
group: Component
order: 31
---

Một thông báo, hay toast, là một thông điệp ngắn ở một góc màn hình cho biết có chuyện vừa xảy ra (một lượt tải xong, một hồ sơ đã bị xóa, mất kết nối) và tự biến mất sau vài giây. Nó không bao giờ lấy focus khỏi việc người dùng đang làm, trừ khi bạn yêu cầu. Một toast có thể mang một hành động (Undo, Retry), một thanh tiến trình, một tiêu đề và một loại với màu của nó: info, success, warning hoặc error. Nó được xây dựng trên [Notification](/base/notification) của base.

Bạn tạo một **toaster** một lần, đặt một `Toaster` trong ứng dụng để vẽ nó, và gọi `toaster.show(...)` từ bất kỳ đâu: một trình xử lý phím, callback của một lệnh fetch, một bộ hẹn giờ.

## Import

```tsx
import { Toaster, createToaster } from "@tvui-kit/component";
```

## Cách dùng

<tv-preview name="component/notification/usage"></tv-preview>

```tsx
// Once, shared by the app:
export const toaster = createToaster();

// Once, in the app's root:
<Toaster toaster={toaster} />;

// Anywhere:
<Button onPress={() => toaster.show("Added to My list")}>
  Add to My list
</Button>;
```

### Loại

`info`, `success`, `warning` và `error` hiện một toast thuộc loại đó: một thanh màu của loại đó trước văn bản. Lỗi và cảnh báo được đọc lên ngay lập tức, ngắt lời:

<tv-preview name="component/notification/types"></tv-preview>

```tsx
<List gap={24}>
  <Button onPress={() => toaster.info("A new episode is out.")}>info</Button>
  <Button onPress={() => toaster.success("Download complete.")}>success</Button>
  <Button onPress={() => toaster.warning("The connection is slow.")}>
    warning
  </Button>
  <Button onPress={() => toaster.error("Playback failed. Try again.")}>
    error
  </Button>
</List>;
```

### Tiêu đề

`title` nằm trên thông điệp, cỡ chữ lớn hơn:

<tv-preview name="component/notification/title"></tv-preview>

```tsx
toaster.success("Season 2 is ready to watch offline.", {
  title: "Download complete",
});
```

### Thời lượng

Một toast biến mất sau 5 giây; `duration` đặt thời gian khác, `false` giữ nó cho tới khi bị đóng. Việc đếm ngược tạm dừng khi focus hoặc con trỏ ở trên toast. `duration` của toaster đặt mặc định cho tất cả:

<tv-preview name="component/notification/duration"></tv-preview>

```tsx
toaster.show({ message: "Two seconds", duration: 2000 });
toaster.show({ message: "Five seconds (default)" });
toaster.warning("Stays until closed", { duration: false });
```

### Vị trí

Mặc định toast hiện ở góc trên bên phải. `placement` đặt nó ở góc khác hoặc ở giữa cạnh trên hay cạnh dưới, cho từng toast hoặc cho toaster. Tối đa `max` toast (3) hiện ở mỗi vị trí; các toast mới nhất ở trên và số còn lại chờ:

<tv-preview name="component/notification/placement"></tv-preview>

```tsx
const toaster = createToaster({ placement: "bottom-center", max: 2 });

toaster.show({ message: "Top left", placement: "top-left" });
```

`"top-left"`, `"top-center"`, `"top-right"`, `"bottom-left"`, `"bottom-center"` và `"bottom-right"`. Trên TV, hãy tránh chỗ phụ đề của video được vẽ.

### Hành động

`action` thêm một nút: Undo, Retry, View. Nhấn nó sẽ chạy `onPress` và đóng toast, trừ khi `onPress` trả về `false`:

<tv-preview name="component/notification/action"></tv-preview>

```tsx
toaster.show({
  message: "Removed from Continue watching",
  action: { label: "Undo", onPress: () => restore(title) },
});
```

Toast không nhận focus, nên chỉ với remote thì hành động của nó nằm ngoài tầm với. Hãy dùng hành động như một lối tắt, không bao giờ là cách duy nhất để làm một việc, hoặc cho toast nhận focus (phần tiếp theo).

### Hỏi một câu trả lời

`focus: true` chuyển focus vào toast khi nó hiện, cho một câu hỏi mà người dùng có thể muốn trả lời ngay. **Back** đóng nó và trả focus lại; nó tự biến mất sau thời lượng của nó như mọi toast khác:

<tv-preview name="component/notification/focus"></tv-preview>

```tsx
toaster.show({
  title: "Continue on this TV?",
  message: "You were watching on your phone.",
  duration: 10000,
  focus: true,
  action: { label: "Continue", onPress: () => resume() },
  onDismiss: (reason) => log(reason),
});
```

`onDismiss(reason)` cho biết nó đã đi như thế nào: `"timeout"`, `"user"` (Back, nút ×, hành động của nó) hoặc `"app"` (`toaster.dismiss`).

### Nhấn vào toast

`onPress` biến cả toast thành một nút, cho chuột hoặc cảm ứng: một cú click lên nó mở thứ mà nó nói tới:

<tv-preview name="component/notification/clickable"></tv-preview>

```tsx
toaster.info("Tap or click to open it.", {
  title: "New episode",
  onPress: () => openEpisode(),
});
```

### Tiến trình và cập nhật

`update(id, changes)` thay đổi một toast trên màn hình: thông điệp, loại, `progress` (0 tới 1, vẽ thành một thanh), thời lượng của nó. Hãy đặt `id` cho toast để cập nhật nó, và `dismissible: false` để ẩn nút × trong lúc công việc đang chạy:

<tv-preview name="component/notification/progress"></tv-preview>

```tsx
const id = toaster.show({
  id: "download",
  title: "Downloading Episode 4",
  progress: 0,
  duration: false,
  dismissible: false,
});

download.onProgress = (p) =>
  toaster.update(id, { progress: p, message: `${Math.round(p * 100)}%` });
download.onDone = () =>
  toaster.update(id, {
    type: "success",
    title: "Episode 4 downloaded",
    progress: undefined,
    duration: 4000,
    dismissible: true,
  });
```

Hiện một toast với `id` của một toast đang trên màn hình sẽ thay thế nó thay vì thêm một toast khác.

### Giao diện của riêng bạn

`render(toast, control)` vẽ mỗi toast theo cách của bạn; `control` có `dismiss()`, `act()`, `left()` (số mili giây còn lại) và `shown()`:

<tv-preview name="component/notification/custom"></tv-preview>

```tsx
const toaster = createToaster({ placement: "bottom-center" });

<Toaster
  toaster={toaster}
  width={360}
  render={(toast) => (
    <Box
      direction="row"
      justify="center"
      align="center"
      width={360}
      padding={[16, 24]}
      radius={999}
      color={theme.colors.foreground}
    >
      <Text color={theme.colors.background}>{toast.message ?? ""}</Text>
    </Box>
  )}
/>;
```

Giao diện mặc định là `ToastCard`, được export để dùng lại bên trong một `render` của riêng bạn.

## API

### `createToaster(options?)`

| Tùy chọn | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `placement` | `ToastPlacement` | `"top-right"` | Nơi các toast của nó hiện. |
| `max` | `number` | `3` | Số toast hiện cùng lúc ở mỗi vị trí; số còn lại chờ. |
| `duration` | `number \| false` | `5000` | Số mili giây một toast ở lại. |

Nó trả về một store:

| Thành phần | Mô tả |
| --- | --- |
| `show(toast \| message)` | Hiện một toast và trả về id của nó. |
| `info`, `success`, `warning`, `error` | `(message, options?) => id`: một toast thuộc loại đó. |
| `update(id, changes)` | Thay đổi một toast trên màn hình. |
| `dismiss(id?, reason?)` | Gỡ một toast, hoặc tất cả. |
| `toasts()` | Mọi toast, đang hiện và đang chờ. |

### Một toast

| Trường | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `message` | `string` | | Văn bản. |
| `title` | `string` | | Trên thông điệp. |
| `type` | `"neutral" \| "info" \| "success" \| "warning" \| "error"` | `"neutral"` | Màu của nó và mức độ khẩn khi đọc lên. |
| `content` | `Element` | | Thêm nội dung dưới thông điệp. |
| `duration` | `number \| false` | của toaster | Số mili giây nó ở lại; `false` cho tới khi bị đóng. |
| `placement` | `ToastPlacement` | của toaster | Nơi nó hiện. |
| `action` | `{ label, onPress }` | | Một nút; `onPress` trả về `false` sẽ giữ toast lại. |
| `onPress` | `() => void` | | Một lần nhấn lên chính toast. |
| `onDismiss` | `(reason) => void` | | Nó đã đi: `"timeout"`, `"user"` hoặc `"app"`. |
| `dismissible` | `boolean` | `true` | Hiện một nút ×. |
| `progress` | `number` | | 0 tới 1: một thanh tiến trình. |
| `focus` | `boolean` | `false` | Nhận focus khi nó hiện. |
| `id` | `string` | tự sinh | Để cập nhật nó, hoặc thay thế nó bằng cách hiện lại. |

### Props của `Toaster`

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `toaster` | `ToasterStore` | | Bắt buộc: thứ cần vẽ. |
| `render` | `(toast, control) => Element` | `ToastCard` | Vẽ một toast. |
| `width` | `number` | `560` | Chiều rộng của một toast. |
| `gap` | `number` | `spacing.sm` | Khoảng cách giữa các toast. |
| `margin` | `number` | `spacing.xl` | Khoảng cách tới các cạnh màn hình. |
| `layer` | `number` | `20` | Lớp của nó: trên dialog, không dưới thứ gì của bộ kit. |

## Trạng thái

| Trạng thái | Giao diện |
| --- | --- |
| hiện | Một thẻ tô `colors.surface`, `radius.lg`, viền 2px `colors.border`, một thanh màu của loại trước văn bản (`colors.info`, `success`, `warning`, nếu không có thì xanh dương, xanh lá và hổ phách; `destructive` cho lỗi; không có cho neutral). Nó mờ dần vào trong `motion.duration`. |
| có focus bên trong | Nút đang có focus (hoặc phần văn bản, khi có `onPress`) hiện vòng `colors.ring`; việc đếm ngược tạm dừng. |
| tiến trình | Một thanh dưới thông điệp, nền `colors.muted` tô màu của loại (`colors.primary` cho neutral). |

## Focus và phím remote

Toast không nhận focus trừ khi đặt `focus`; remote vẫn di chuyển trong ứng dụng như thể chúng không có ở đó.

| Phím | Khi focus ở trong một toast |
| --- | --- |
| **OK** / **Enter** | Nhấn phần đang có focus: phần văn bản (khi có `onPress`), hành động hoặc nút ×. |
| **Left** / **Right** | Di chuyển giữa chúng. |
| **Back** / **Escape** | Đóng toast và trả focus về chỗ cũ. |

## Chuột và con trỏ

Khi [`usePointer`](/base/pointer) đang chạy, hành động và nút × của toast nhận rê chuột và click; một toast có `onPress` nhận click ở bất kỳ đâu trên nó. Khi focus ở trên một toast (sau một cú click), việc đếm ngược của nó tạm dừng, và nó trả focus lại khi đóng. Toast chỉ chiếm phần diện tích chúng che: ứng dụng xung quanh vẫn nhận con trỏ như bình thường.

## Cảm ứng

Một cú chạm nhấn hành động, nút × hoặc một toast có `onPress`.

## Trợ năng

Mỗi toast được đọc lên khi nó hiện: `"Error"` hoặc `"Warning"` cho các loại đó, rồi tới tiêu đề và thông điệp, chẳng hạn `"Error, Playback failed. Try again."`. Lỗi và cảnh báo ngắt những gì đang được đọc; các loại khác chờ tới lượt. Một lần cập nhật không được đọc lại, nên thanh tiến trình không lải nhải: hãy hiện một toast mới cho một kết quả quan trọng. Một toast có hành động đọc nhãn của hành động khi nó nhận focus.

Một thông điệp mà người dùng phải xử lý nên là một [Dialog](/components/dialog) hoặc một [Alert Dialog](/components/alert-dialog), không phải một toast tự biến mất.

## Adapter

Nó cần `Overlay` và `FocusScope` từ adapter: các module `overlay` và `focusScope` của `@tvui-kit/adapter-solidtv`.

## Theme token

`colors.surface`, `surfaceForeground`, `mutedForeground`, `border`, `ring`, `muted`, `primary`, `destructive`, và các token tùy chọn `info`, `success`, `warning`; `typography.fontFamily`, `sm`, `md`; `spacing.xs`, `sm`, `md`, `xl`; `radius.sm`, `lg`, `full`; `focus.ringWidth`; `motion.duration`, `easing`.
