---
title: Slider
description: Thanh trượt chưa có style cho một giá trị hoặc một khoảng, điều khiển bằng remote, chuột và cảm ứng.
group: Base
order: 17
---

`Slider` là thanh trượt chưa có style: một rãnh với một núm cho một giá trị, hoặc hai núm cho một khoảng. Nó là một điểm dừng focus: các phím mũi tên theo hướng của nó đổi giá trị theo bước, các phím mũi tên theo chiều kia chuyển focus đi. Một lần bấm con trỏ đưa núm gần hơn tới đó và kéo nó. Nó vẽ một rãnh đơn giản, phần đã chọn, các vạch và núm tròn từ màu và kích thước bạn truyền vào, hoặc núm của riêng bạn. `createSlider` là cùng trạng thái đó nhưng không kèm phần tử, để làm thanh trượt theo giao diện của riêng bạn.

## Import

```tsx
import {
  Slider,
  createSlider,
  type SliderState,
  type SliderValue,
} from "@tvui-kit/base";
```

## Cách dùng

<tv-preview name="base/slider/usage"></tv-preview>

```tsx
const [volume, setVolume] = createSignal<SliderValue>(40);

<Slider
  label="Volume"
  defaultValue={40}
  onValueChange={setVolume}
  thumbFocusColor="#3b82f6ff"
/>;
```

### Khoảng

Hai giá trị tạo hai núm; **OK** đổi núm mà các phím mũi tên di chuyển:

<tv-preview name="base/slider/range"></tv-preview>

```tsx
<Slider
  label="Year"
  min={1950}
  max={2025}
  defaultValue={[1990, 2010]}
  minGap={5}
  thumbFocusColor="#3b82f6ff"
  length={900}
/>;
```

### Dọc

<tv-preview name="base/slider/vertical"></tv-preview>

```tsx
<List orientation="horizontal" gap={64}>
  <Slider orientation="vertical" label="Left" length={360} defaultValue={70} />
  <Slider orientation="vertical" label="Right" length={360} defaultValue={55} />
</List>;
```

### Vạch mốc

<tv-preview name="base/slider/marks"></tv-preview>

```tsx
<Slider
  label="Text size"
  min={1}
  max={5}
  defaultValue={3}
  length={720}
  marks={["XS", "S", "M", "L", "XL"].map((label, i) => ({
    value: i + 1,
    label,
  }))}
/>;
```

### Núm của riêng bạn

`thumb` vẽ từng núm: nó nhận `index`, `value`, `size` của núm, và cho biết núm đang `active` (thanh trượt có focus và remote đang di chuyển núm này) hay `dragging`:

<tv-preview name="base/slider/thumb"></tv-preview>

```tsx
<Slider
  label="Zoom"
  min={50}
  max={200}
  step={10}
  defaultValue={100}
  length={720}
  thumbSize={56}
  trackThickness={4}
  thumb={(t) => (
    <Box
      width={t.size}
      height={t.size}
      radius={12}
      color={t.active ? "#3b82f6ff" : "#404040ff"}
      direction="row"
      justify="center"
      align="center"
    >
      <Text fontSize={20}>{`${t.value}`}</Text>
    </Box>
  )}
/>;
```

## Props

Mọi prop của [Focusable](/base/host#focusable) trừ `children`, `onPress`, `onKeyDown` và các handler con trỏ, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `value` | `number \| [number, number]` | | Giá trị controlled; hai số tạo thành một khoảng. |
| `defaultValue` | `number \| [number, number]` | `min` | Giá trị ban đầu khi uncontrolled. |
| `onValueChange` | `(value: SliderValue) => void` | | Mỗi giá trị mới: mỗi bước phím, liên tục khi kéo. |
| `onValueCommit` | `(value: SliderValue) => void` | | Thay đổi đã xong: thả con trỏ, một phím, nhả phím đang giữ (250 ms sau lần lặp cuối). |
| `min`, `max` | `number` | `0`, `100` | Khoảng giá trị. |
| `step` | `number` | `1` | Khoảng cách giữa các giá trị, tính từ `min`; `0` cho phép mọi giá trị. |
| `largeStep` | `number` | `10` | Số bước của Page Up / Page Down, và số bước nhiều nhất của một phím đang giữ. |
| `minGap` | `number` | `0` | Hai đầu của khoảng luôn cách nhau ít nhất chừng này. |
| `scale` | `"linear" \| "log"` | `"linear"` | `log` dành nhiều rãnh hơn cho giá trị nhỏ (cần `min > 0`). |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Chỉ đọc một lần. Dọc: giá trị lớn nhất ở trên. |
| `disabled` | `boolean` | `false` | Không focus, không phím, không con trỏ. |
| `label` | `string` | | Được đọc lên cùng giá trị. |
| `formatValue` | `(value: number) => string` | `String` | Cách đọc một giá trị. |
| `length` | `number` | `600` | Chiều dài theo hướng của nó, tính cả núm. |
| `trackThickness` | `number` | `8` | |
| `thumbSize` | `number` | `32` | |
| `trackColor`, `rangeColor` | `Color` | `#404040ff`, `#3b82f6ff` | Rãnh, và phần đã chọn (từ `min` tới giá trị, hoặc giữa hai núm của khoảng). |
| `thumbColor`, `thumbFocusColor` | `Color` | `#fafafaff`, `thumbColor` | Một núm, và núm đang hoạt động khi thanh trượt có focus. |
| `marks` | `SliderMark[]` | | `{ value, label? }`: một vạch, và nhãn bên dưới. |
| `markColor`, `labelColor`, `fontFamily`, `fontSize` | | `#a3a3a3ff`, `markColor`, của adapter, `24` | Các vạch và nhãn của chúng. |
| `thumb` | `(props: SliderThumbProps) => Element` | | Vẽ núm theo cách của bạn. |
| `sliderRef` | `(slider: SliderState) => void` | | Nhận trạng thái. |

### `createSlider(props, announce?)`

Nhận các prop trạng thái (`value`, `defaultValue`, `onValueChange`, `onValueCommit`, `min`, `max`, `step`, `largeStep`, `minGap`, `scale`, `orientation`, `disabled`) và trả về một `SliderState`:

| Thành phần | Mô tả |
| --- | --- |
| `value()`, `thumbs()`, `ratios()` | Giá trị, giá trị của từng núm, và vị trí của từng núm dọc rãnh (0 tới 1). |
| `active()`, `setActive(thumb)` | Núm mà remote di chuyển và lần bấm con trỏ kéo. |
| `dragging()` | Con trỏ đang kéo một núm. |
| `setValue(value)` | Đặt giá trị như một phím: làm tròn theo bước, `onValueChange`, rồi `onValueCommit`. |
| `onKeyDown(event)` | Các phím mũi tên theo hướng của nó, Page Up / Down, Home, End; trả về true khi đã nhận phím. |
| `press(ratio)`, `drag(ratio)`, `release(canceled?)` | Con trỏ tại một vị trí dọc rãnh (0 tới 1). |
| `switchThumb()` | OK của khoảng. |

`announce` được gọi với giá trị mới sau mỗi bước phím. Logic giá trị (làm tròn theo bước, các bước, khoảng không bao giờ vượt qua nhau, thang logarit, lặp phím) nằm trong `@tvui-kit/core`: `snapToStep`, `stepBy`, `valueToRatio`, `ratioToValue`, `rangeKeySteps`, `repeatSteps`, `moveThumb`, `nearestThumb`, `sliderLabel`. Nó không dùng Solid.

## Trạng thái

| Trạng thái | Khi nào |
| --- | --- |
| `$focus` | Thanh trượt đang có focus. |
| `$disabled` | `disabled` là true. |

Núm mà remote di chuyển, và núm đang được kéo, được truyền cho `thumb` dưới dạng `active` và `dragging`.

## Focus và phím remote

| Phím | Hành động |
| --- | --- |
| **Right** / **Left** (ngang), **Up** / **Down** (dọc) | Tăng hoặc giảm một bước. Khi giữ, nhanh dần tới `largeStep` bước mỗi lần. Vẫn bị giữ lại ở hai đầu. |
| Hai phím mũi tên còn lại | Không bị giữ lại: chúng chuyển focus. |
| **Page Up** / **Page Down** | `largeStep` bước. |
| **Home** / **End** | Về `min` / `max`. |
| **Enter** / OK | Khoảng: đổi núm đang hoạt động. |

Khi con trỏ đang được dùng với một adapter ẩn dáng focus (`focusVisible` với `@tvui-kit/adapter-solidtv`), `thumbFocusColor` của nút kéo đang hoạt động (và `active` trong `thumb`) cũng không được vẽ. Focus vẫn ở nguyên chỗ, và phím kế tiếp vẽ lại nó (xem [Host components](/base/host#dáng-focus-khi-dùng-con-trỏ)).

## Chuột và con trỏ

Khi [`usePointer`](/base/pointer) đang chạy, rê chuột sẽ đánh dấu thanh trượt. Một lần bấm chuyển focus tới nó, lấy núm gần hơn (giữa hai núm cùng một chỗ, lấy núm có thể đi theo hướng đó), đưa nó tới đó và theo lần kéo ra cả ngoài phạm vi thanh trượt; thả ra gọi `onValueCommit`. Kéo bằng cảm ứng không làm trang cuộn. Một lần bấm bị nền tảng hủy đưa giá trị về như lúc bắt đầu.

## Trợ năng

Khi nhận focus, trình đọc màn hình đọc `"<label>, slider, <value>"`, hoặc `"<label>, range slider, <from> to <to>, adjusting maximum"`, rồi `"disabled"`. Mỗi bước phím đọc giá trị mới của núm đang hoạt động, ngắt câu đang đọc.

## Adapter

Cần `onKeyDown` của `Focusable` (với `repeat` cho phím đang giữ) và các handler con trỏ của nó, cùng `measureText` để căn giữa nhãn vạch mốc. Mọi adapter của kit đều có.

## Theme token

Không có.
