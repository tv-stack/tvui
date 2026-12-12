---
title: Stepper
description: Các bước không style của một quy trình, nối bằng đường kẻ, và trạng thái bước để tự dựng của riêng bạn.
group: Base
order: 34
---

`Stepper` cho biết người dùng đang ở đâu trong một quy trình nhiều bước (đăng ký, cài đặt TV, thanh toán): mỗi bước có một chỉ báo và một nhãn, các bước trước bước hiện tại là đã xong, nối bằng các đường kẻ được tô dần khi người dùng đi tiếp. Mặc định nó chỉ hiện tiến độ và không nhận focus. Với `interactive`, các bước thành điểm focus và OK hoặc click quay lại một bước đã làm (hoặc bất kỳ bước nào, với `linear={false}`). Một bước có thể được đánh dấu là cần chú ý. Bạn tự cho nó giao diện; [Stepper](/components/stepper) trong `@tvui-kit/component` là cùng các bước đó với giao diện của theme.

`createStepper` chỉ là trạng thái bước. Các trạng thái (`stepStatus`), quy tắc bước nào được chọn (`canSelectStep`) và câu đọc lên (`stepLabel`) là hàm thuần trong `@tvui-kit/core`.

## Import

```tsx
import {
  Stepper,
  createStepper,
  type StepItem,
  type StepState,
  type StepperProps,
} from "@tvui-kit/base";
```

## Cách dùng

<tv-preview name="base/stepper/usage"></tv-preview>

```tsx
const steps: StepItem[] = [
  { label: "Account" },
  { label: "Plan" },
  { label: "Payment" },
  { label: "Done" },
];

<Stepper
  steps={steps}
  defaultCurrent={1}
  textColor="#fafafaff"
  connectorColor="#404040ff"
  completeConnectorColor="#3b82f6ff"
/>;
```

Chỉ báo hiện số thứ tự của bước (hoặc `icon` của nó), và `"!"` ở bước có `error`. `indicator`, `content` và `connector` vẽ theo cách của bạn.

### Quay lại một bước

Với `interactive`, các bước là điểm focus trong một hàng. Stepper tuyến tính (mặc định) cho người dùng quay lại bước đã tới, không cho nhảy lên trước; các bước không chọn được bị phím mũi tên bỏ qua. Ở dạng controlled, các nút của chính ứng dụng đưa nó đi tiếp:

<tv-preview name="base/stepper/interactive"></tv-preview>

```tsx
const [current, setCurrent] = createSignal(2);

<List orientation="vertical" gap={40}>
  <Stepper
    autofocus
    interactive
    steps={steps}
    current={current()}
    onCurrentChange={setCurrent}
    stepStyle={{
      direction: "row",
      align: "center",
      padding: [12, 20],
      radius: 12,
      border: { width: 0, color: "#3b82f6ff" },
      $focus: { border: { width: 4, color: "#3b82f6ff" } },
    }}
  />
  <List gap={24}>
    <Button label="Back" onPress={() => setCurrent((c) => c - 1)}>
      <Text fontSize={30}>Back</Text>
    </Button>
    <Button label="Next" onPress={() => setCurrent((c) => c + 1)}>
      <Text fontSize={30}>Next</Text>
    </Button>
  </List>
</List>;
```

`linear={false}` cho chọn bất kỳ bước nào đang bật, cho một quy trình mà các bước không phụ thuộc nhau.

### Dọc, có mô tả và một lỗi

`orientation="vertical"` xếp các bước thành cột, với đường kẻ giữa chúng nằm dưới các chỉ báo. `description` là dòng thứ hai; `error` đánh dấu một bước cần chú ý, bất kể bước hiện tại là gì.

<tv-preview name="base/stepper/vertical"></tv-preview>

```tsx
<Stepper
  orientation="vertical"
  defaultCurrent={2}
  connectorLength={40}
  descriptionColor="#a3a3a3ff"
  steps={[
    {
      label: "Pair the remote",
      description: "Hold OK and Back for 3 seconds",
    },
    { label: "Connect to Wi-Fi", description: "Home network" },
    {
      label: "Sign in",
      description: "Scan the code with your phone",
      error: true,
    },
    { label: "Pick your apps" },
  ]}
/>;
```

`labelPlacement="bottom"` đặt mỗi nhãn dưới chỉ báo của nó trong stepper ngang. Với `content` hoặc `indicator` của riêng bạn, hãy truyền `stepWidth` (chiều rộng mỗi bước khi đó) và `connectorInset` (chỗ đường kẻ gặp các chỉ báo).

### Các bước của riêng bạn trên `createStepper`

```tsx
const flow = createStepper({ steps, defaultCurrent: 1 });

flow.current(); // 1
flow.status(0); // "complete"
flow.selectable(3); // false: not reached yet
flow.select(0); // back to the first step
```

## Props

Nhận các prop của Box trừ `children` và `direction` (vị trí, kích thước, `align`, `gap`), cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `steps` | `StepItem[]` | bắt buộc | Các bước: `label`, `description`, `icon`, `disabled`, `error`. |
| `current` | `number` | | Bước hiện tại dạng controlled, bắt đầu từ 0. |
| `defaultCurrent` | `number` | `0` | Bước ban đầu khi uncontrolled. |
| `onCurrentChange` | `(index: number) => void` | | Được gọi với bước vừa được chọn. |
| `linear` | `boolean` | `true` | Chỉ chọn được các bước đã tới. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Một hàng hoặc một cột bước. |
| `interactive` | `boolean` | `false` | Các bước là điểm focus, OK hoặc click biến bước thành bước hiện tại. |
| `autofocus` | `boolean` | `false` | Với `interactive`, nhận focus ở bước hiện tại. |
| `disabled` | `boolean` | `false` | Mọi bước bỏ qua OK và con trỏ. |
| `stepStyle` | `BoxStyleSheet \| (state: StepState) => BoxStyleSheet` | | Khung của từng bước; `$pressed` là bước hiện tại. |
| `stepTransition` | `BoxProps["transition"]` | | Transition của từng bước. |
| `indicator` | `(step, state: Accessor<StepState>) => Element` | số, `icon` hoặc `"!"` | Vẽ chỉ báo của một bước. |
| `content` | `(step, state) => Element` | nhãn và mô tả | Vẽ nội dung của một bước. |
| `connector` | `(complete: boolean) => Element` | đường kẻ 2 px | Đường kẻ giữa hai bước. |
| `connectorLength` | `number` | `48` | Độ dài của đường kẻ mặc định. |
| `connectorColor`, `completeConnectorColor` | `Color` | | Đường kẻ, và đường kẻ sau một bước đã xong. |
| `stepGap` | `number` | `12` | Khoảng cách giữa chỉ báo và nội dung, và giữa các bước và đường kẻ. |
| `labelPlacement` | `"end" \| "bottom"` | `"end"` | Nội dung bên cạnh hoặc bên dưới chỉ báo. |
| `stepWidth` | `number \| (step) => number` | chữ rộng nhất | Khi nhãn ở dưới, chiều rộng mỗi bước. |
| `connectorInset` | `number` | nửa cỡ chữ | Chỗ đường kẻ gặp các chỉ báo: tính từ mép đầu (dọc) hoặc từ trên (nhãn ở dưới). |
| `words` | `StepWords` | tiếng Anh | Các từ dùng khi đọc một bước. |
| `fontFamily`, `fontSize`, `textColor`, `descriptionColor` | | `fontSize` 30 | Chữ của nội dung mặc định. |

`StepState`: `index`, `count`, `status` (`"complete"`, `"current"`, `"upcoming"`, `"error"`), `focused`, `selectable`.

### `createStepper(props)`

Nhận `steps`, `current`, `defaultCurrent`, `onCurrentChange` và `linear`; trả về `current()`, `status(index)`, `selectable(index)` và `select(index)`.

## Trạng thái

| Trạng thái | Khi nào |
| --- | --- |
| `$pressed` | Bước hiện tại (với `interactive`). |
| `$focus` | Bước đang focus. |
| `$disabled` | Bước không chọn được: phía trước bước hiện tại khi tuyến tính, có `disabled`, hoặc mọi bước khi có `disabled`. |

## Focus và phím remote

Không có `interactive` thì stepper không nhận focus.

| Phím | Tác dụng |
| --- | --- |
| **Trái** / **Phải** (dọc: **Lên** / **Xuống**) | Bước chọn được trước hoặc sau. |
| **OK** / **Enter** | Biến bước đang focus thành bước hiện tại. |

Focus đi vào ở bước hiện tại. Stepper không cuộn: hãy giữ nó đủ ngắn để vừa màn hình.

Khi con trỏ đang được dùng với một adapter ẩn dáng focus (`focusVisible` với `@tvui-kit/adapter-solidtv`), trạng thái `focused` của mỗi bước cũng không được vẽ. Focus vẫn ở nguyên chỗ, và phím kế tiếp vẽ lại nó (xem [Host components](/base/host#dáng-focus-khi-dùng-con-trỏ)).

## Chuột và con trỏ

Khi [`usePointer`](/base/pointer) đang chạy và có `interactive`:

- **Hover** gán `$hover` cho một bước chọn được; focus vẫn ở chỗ cũ.
- **Click** biến nó thành bước hiện tại, giống như OK.
- **Bị vô hiệu hoá:** các bước không chọn được bỏ qua hover và click.

## Cảm ứng

**Chạm** hoạt động như click.

## Trợ năng

Một bước đọc vị trí, nhãn và trạng thái, rồi tới mô tả: `"Step 2 of 4, Plan, current"`, `"Step 3 of 4, Sign in, needs attention, Scan the code with your phone"`. Các trạng thái đọc là `complete`, `current`, `not started` và `needs attention`; truyền `words` (`step(index, count)`, `status`) cho ngôn ngữ khác. Stepper không interactive thì không tự được đọc: hãy đọc bước mới bằng [`useAnnounce`](/base/host#dịch-vụ) khi quy trình đi tiếp.

## Adapter

Chạy trên mọi adapter: nó chỉ được dựng từ các [host component](/base/host) (`Box`, `List`, `Focusable`, `Text`) và `measureText`.

## Theme token

Không có: giao diện đến từ các prop.
