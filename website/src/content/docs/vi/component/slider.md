---
title: Slider
description: Thanh trượt có style cho một giá trị hoặc một khoảng, dùng cho âm lượng, tua, cài đặt và bộ lọc.
group: Component
order: 27
---

`Slider` chọn một số trong một khoảng bằng cách kéo núm trượt dọc theo rãnh: âm lượng, vị trí tua, độ sáng, khoảng giá. Nhãn và giá trị nằm phía trên rãnh, phần rãnh tới giá trị được tô màu `colors.primary`. Với hai giá trị, nó là thanh trượt khoảng có hai núm. Nó được xây dựng trên [Slider](/base/slider) của base.

Trên TV, thanh trượt là một điểm dừng focus. Các phím mũi tên dọc theo nó đổi giá trị (giữ phím thì nhanh dần), còn các phím mũi tên theo chiều kia chuyển focus đi, nên một cột thanh trượt được lướt bằng Up và Down, và mỗi thanh được chỉnh bằng Left và Right.

## Import

```tsx
import { Slider } from "@tvui-kit/component";
```

## Cách dùng

<tv-preview name="component/slider/usage"></tv-preview>

```tsx
<Slider label="Volume" defaultValue={40} />;
```

### Thay đổi và xác nhận

`onValueChange` được gọi với mỗi giá trị mới: mỗi bước phím, và suốt quá trình kéo. `onValueCommit` được gọi một lần khi thay đổi xong: thả con trỏ, bấm một phím, hoặc nhả một phím đang giữ. Hãy hiện vị trí từ cái đầu và tua video từ cái sau. `largeStep` đặt số bước của Page Up và Page Down, và tốc độ tối đa của phím đang giữ:

<tv-preview name="component/slider/events"></tv-preview>

```tsx
const [position, setPosition] = createSignal(754);
const time = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

<Slider
  label="Episode 4"
  width={1200}
  max={2580}
  value={position()}
  formatValue={time}
  largeStep={30}
  onValueChange={(v) => setPosition(v as number)}
  onValueCommit={(v) => player.seek(v as number)}
/>;
```

### Khoảng

Truyền hai giá trị để có hai núm. **OK** đổi núm mà các phím mũi tên di chuyển, và trình đọc màn hình nói núm nào. Một lần bấm con trỏ lấy núm gần hơn. `minGap` giữ hai đầu cách nhau; hai núm không bao giờ vượt qua nhau:

<tv-preview name="component/slider/range"></tv-preview>

```tsx
const [price, setPrice] = createSignal<SliderValue>([20, 80]);

<Slider
  label="Price"
  defaultValue={[20, 80]}
  minGap={10}
  formatValue={(v) => `$${v}`}
  onValueChange={setPrice}
/>;
```

### Dọc

`orientation="vertical"` đặt giá trị lớn nhất ở trên; Up và Down đổi giá trị, Left và Right chuyển focus, nên một hàng thanh trượt dọc trông như bộ chỉnh âm (equalizer):

<tv-preview name="component/slider/vertical"></tv-preview>

```tsx
<List orientation="horizontal" gap={48}>
  {["60", "230", "910", "3.6k", "14k"].map((band, i) => (
    <Slider
      orientation="vertical"
      height={360}
      label={band}
      min={-12}
      max={12}
      defaultValue={[2, 4, 0, -3, 5][i]}
      formatValue={(v) => `${v} dB`}
    />
  ))}
</List>;
```

### Bước, số thập phân và khoảng âm

`step` đặt khoảng cách giữa các giá trị, tính từ `min`; giá trị không bị nhiễu số thực (`0.1 + 0.2` là `0.3`). `min` và `max` có thể âm. `step={0}` cho phép mọi giá trị:

<tv-preview name="component/slider/steps"></tv-preview>

```tsx
<List orientation="vertical" gap={40}>
  <Slider
    label="Opacity"
    min={0}
    max={1}
    step={0.05}
    defaultValue={0.8}
    formatValue={(v) => `${Math.round(v * 100)}%`}
  />
  <Slider
    label="Temperature"
    min={-10}
    max={40}
    step={0.5}
    defaultValue={21.5}
    formatValue={(v) => `${v} °C`}
  />
</List>;
```

### Vạch mốc

`marks` vẽ một vạch tại mỗi giá trị, kèm nhãn bên dưới:

<tv-preview name="component/slider/marks"></tv-preview>

```tsx
<Slider
  label="Playback speed"
  min={0.5}
  max={2}
  step={0.25}
  defaultValue={1}
  width={720}
  formatValue={(v) => `${v}x`}
  marks={[0.5, 1, 1.5, 2].map((v) => ({ value: v, label: `${v}x` }))}
/>;
```

### Thang logarit

`scale="log"` dành nhiều rãnh hơn cho các giá trị nhỏ, cho những khoảng trải qua nhiều bậc độ lớn. `min` phải lớn hơn 0:

<tv-preview name="component/slider/scale"></tv-preview>

```tsx
<Slider
  label="Bitrate"
  scale="log"
  min={100}
  max={50000}
  step={100}
  defaultValue={4000}
  formatValue={(v) => `${v} kbps`}
/>;
```

### Kích thước

`size` đặt độ dày của rãnh và cỡ núm: 6 và 24, 8 và 32 (mặc định), 12 và 40 pixel:

<tv-preview name="component/slider/sizes"></tv-preview>

```tsx
<List orientation="vertical" gap={40}>
  <Slider size="sm" label="Small" defaultValue={30} />
  <Slider size="md" label="Medium (default)" defaultValue={50} />
  <Slider size="lg" label="Large" defaultValue={70} />
</List>;
```

### Màu

`color` tô phần đã chọn và viền của núm:

<tv-preview name="component/slider/color"></tv-preview>

```tsx
<List orientation="vertical" gap={40}>
  <Slider label="Brightness" color="#facc15ff" defaultValue={65} />
  <Slider label="Bass" color="#22c55eff" defaultValue={[30, 70]} />
</List>;
```

### Vô hiệu hóa

<tv-preview name="component/slider/disabled"></tv-preview>

```tsx
<List orientation="vertical" gap={40}>
  <Slider label="Volume" defaultValue={40} />
  <Slider label="Balance (disabled)" disabled defaultValue={50} />
</List>;
```

## Props

Mọi prop của [Slider của base](/base/slider) trừ các prop giao diện, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `label` | `string` | | Chữ phía trên rãnh, cũng được đọc lên. |
| `value` | `number \| [number, number]` | | Giá trị controlled; hai số tạo thành một khoảng. |
| `defaultValue` | `number \| [number, number]` | `min` | Giá trị ban đầu khi uncontrolled. |
| `onValueChange` | `(value: SliderValue) => void` | | Mỗi giá trị mới: mỗi bước phím, liên tục khi kéo. |
| `onValueCommit` | `(value: SliderValue) => void` | | Thay đổi đã xong: thả con trỏ, một phím, nhả phím đang giữ. |
| `min`, `max` | `number` | `0`, `100` | Khoảng giá trị. |
| `step` | `number` | `1` | Khoảng cách giữa các giá trị, tính từ `min`; `0` cho phép mọi giá trị. |
| `largeStep` | `number` | `10` | Số bước của Page Up / Page Down, và số bước nhiều nhất của một phím đang giữ. |
| `minGap` | `number` | `0` | Hai đầu của khoảng luôn cách nhau ít nhất chừng này. |
| `scale` | `"linear" \| "log"` | `"linear"` | Cách các giá trị trải dọc rãnh. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Chỉ đọc một lần. |
| `marks` | `{ value: number; label?: string }[]` | | Các vạch trên rãnh, kèm nhãn. |
| `formatValue` | `(value: number) => string` | `String` | Cách hiện và đọc một giá trị. |
| `showValue` | `boolean` | `true` khi có `label` | Giá trị ở cuối hàng nhãn. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Độ dày rãnh và cỡ núm. |
| `width` | `number` | `640` | Chiều rộng của thanh trượt ngang. |
| `height` | `number` | `320` | Chiều dài rãnh của thanh trượt dọc. |
| `color` | `Color` | `colors.primary` | Phần đã chọn. |
| `disabled` | `boolean` | `false` | Độ mờ đục 40%, không focus, không phím, không con trỏ. |
| `sliderRef` | `(slider: SliderState) => void` | | Trạng thái và các hành động của thanh trượt; xem [`createSlider`](/base/slider#createsliderprops-announce). |

## Trạng thái

| Trạng thái | Giao diện |
| --- | --- |
| bình thường | Rãnh `colors.muted`, phần đã chọn `colors.primary`, núm `colors.primaryForeground` với viền `colors.primary` dày 3 px. Nhãn `colors.mutedForeground`. |
| có focus | Núm đang hoạt động giữ nguyên kích thước (chỉ to lên khi theme có `focus.scale` lớn hơn 1), viền thành vòng focus dày `focus.ringWidth` màu `colors.ring` và tâm được tô; nhãn chuyển sang `colors.foreground`. |
| đang kéo | Núm đang được kéo trông như có focus. |
| vô hiệu hóa | Độ mờ đục 40%. |

## Focus và phím remote

| Phím | Ngang | Dọc |
| --- | --- | --- |
| **Right** / **Up** | Right: tăng một bước. Up: chuyển focus. | Up: tăng một bước. Right: chuyển focus. |
| **Left** / **Down** | Left: giảm một bước. Down: chuyển focus. | Down: giảm một bước. Left: chuyển focus. |
| **Page Up** / **Page Down** | `largeStep` bước. | Như vậy. |
| **Home** / **End** | Về `min` / `max`. | Như vậy. |
| **Enter** / OK | Khoảng: đổi núm mà các phím di chuyển. | Như vậy. |
| **Back** | Không bị giữ lại. | Như vậy. |

Khi giữ, một phím mũi tên nhanh dần: một bước mỗi lần trong những lần lặp đầu, rồi 2, rồi 5, rồi `largeStep` bước mỗi lần. Các phím mũi tên dọc theo thanh trượt vẫn bị giữ lại ngay cả ở hai đầu, nên phím đang giữ không đưa focus ra khỏi nó. Mỗi bước gọi `onValueChange`; một lần bấm gọi `onValueCommit` ngay, còn phím đang giữ gọi nó một phần tư giây sau khi được nhả.

Khi con trỏ đang được dùng với một adapter ẩn dáng focus (`focusVisible` với `@tvui-kit/adapter-solidtv`), dáng của nút kéo đang hoạt động và màu sáng hơn của nhãn cũng không được vẽ. Focus vẫn ở nguyên chỗ, và phím kế tiếp vẽ lại nó (xem [Host components](/base/host#dáng-focus-khi-dùng-con-trỏ)).

## Chuột và con trỏ

Khi [`usePointer`](/base/pointer) đang chạy:

- **Rê chuột** hiện giao diện hover của thanh trượt; focus vẫn ở chỗ cũ. Một lần bấm chuyển focus tới nó.
- **Bấm** ở bất kỳ đâu trên rãnh sẽ đưa núm gần hơn tới đó; **kéo** sẽ di chuyển nó, kể cả ra ngoài hai đầu (nó dừng ở `min` và `max`). **Thả** gọi `onValueCommit`.
- Trong khi đang kéo, hover không đánh dấu component khác.
- **Bị vô hiệu hóa:** thanh trượt bị vô hiệu hóa bỏ qua hover và các lần bấm.

## Cảm ứng

- **Chạm** vào rãnh đưa núm gần hơn tới đó; **kéo** sẽ di chuyển nó, và trang không cuộn khi ngón tay đang ở trên thanh trượt.
- Một lần bấm bị nền tảng hủy (một cử chỉ hệ thống) đưa giá trị về như cũ.

## Trợ năng

Khi nhận focus, trình đọc màn hình đọc nhãn, vai trò và giá trị qua `formatValue`: `"Volume, slider, 40"`, hoặc với khoảng `"Price, range slider, $20 to $80, adjusting maximum"`. Mỗi bước phím đọc ngay giá trị mới (ngắt câu đang đọc), nên khi giữ phím người dùng nghe được đang ở đâu.

## Adapter

Chạy được trên mọi adapter có `onKeyDown` và các handler con trỏ của `Focusable` (`onPointerDown`, `onPointerMove`, `onPointerUp`). Với `@tvui-kit/adapter-solidtv`, các thao tác kéo bằng chuột và cảm ứng đi tới thanh trượt và kéo bằng cảm ứng không cuộn trang; việc lặp phím do nền tảng cung cấp.

## Theme token

`colors.foreground`, `mutedForeground`, `muted`, `primary`, `primaryForeground`, `ring`; `typography.fontFamily`, `sm` (nhãn, giá trị, nhãn vạch mốc); `spacing.xs`; `focus.ringWidth`, `scale`; `motion.duration`, `easing` (núm to lên).
