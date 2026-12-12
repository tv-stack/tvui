---
title: Stepper
description: Các bước có style của một quy trình, theo hàng hoặc theo cột.
group: Component
order: 54
---

`Stepper` là [Stepper của base](/base/stepper) với giao diện của theme: mỗi bước một chỉ báo tròn (`secondary` khi đã xong, `primary` ở bước hiện tại, chỉ có viền ở các bước phía trước, `destructive` khi lỗi), nhãn và mô tả bên cạnh hoặc bên dưới, và các đường kẻ được tô `primary` khi người dùng đi tiếp. Mặc định nó chỉ hiện tiến độ; với `interactive`, các bước là điểm focus để quay lại một bước đã làm.

## Import

```tsx
import { Stepper, type StepItem } from "@tvui-kit/component";
```

## Cách dùng

<tv-preview name="component/stepper/usage"></tv-preview>

```tsx
const steps: StepItem[] = [
  { label: "Account" },
  { label: "Plan" },
  { label: "Payment" },
  { label: "Done" },
];

<Stepper steps={steps} current={step()} />;
```

### Trình hướng dẫn

Các nút của chính quy trình đưa nó đi tiếp; với `interactive`, người dùng còn có thể quay lại một bước đã tới bằng phím mũi tên và OK, hoặc click.

<tv-preview name="component/stepper/wizard"></tv-preview>

```tsx
const [current, setCurrent] = createSignal(1);

<List orientation="vertical" gap={48}>
  <Stepper
    interactive
    steps={steps}
    current={current()}
    onCurrentChange={setCurrent}
  />
  <List>
    <Button
      variant="secondary"
      disabled={current() === 0}
      onPress={() => setCurrent((c) => c - 1)}
    >
      Back
    </Button>
    <Button
      autofocus
      disabled={current() === steps.length - 1}
      onPress={() => setCurrent((c) => c + 1)}
    >
      Next
    </Button>
  </List>
</List>;
```

### Mô tả, dạng dọc

<tv-preview name="component/stepper/descriptions"></tv-preview>

```tsx
<Stepper
  orientation="vertical"
  defaultCurrent={2}
  connectorLength={32}
  steps={[
    {
      label: "Pair the remote",
      description: "Hold OK and Back for 3 seconds",
    },
    { label: "Connect to Wi-Fi", description: "Home network" },
    { label: "Sign in", description: "Scan the code with your phone" },
    { label: "Pick your apps", description: "You can change them later" },
  ]}
/>;
```

### Nhãn bên dưới, và một lỗi

`labelPlacement="bottom"` căn giữa mỗi nhãn dưới chỉ báo của nó. Bước có `error` được vẽ màu `destructive` với `"!"` và đọc là cần chú ý.

<tv-preview name="component/stepper/labelsBelow"></tv-preview>

```tsx
<Stepper
  labelPlacement="bottom"
  defaultCurrent={2}
  steps={[
    { label: "Cart" },
    { label: "Delivery", description: "Tomorrow" },
    { label: "Payment", error: true, description: "Card declined" },
    { label: "Confirm" },
  ]}
/>;
```

### Kích thước

<tv-preview name="component/stepper/sizes"></tv-preview>

```tsx
<List orientation="vertical" gap={40}>
  <Stepper size="sm" steps={steps} defaultCurrent={2} />
  <Stepper size="md" steps={steps} defaultCurrent={2} />
  <Stepper size="lg" steps={steps.slice(0, 3)} defaultCurrent={1} />
</List>;
```

### Các bước theo thứ tự bất kỳ

`linear={false}` cho người dùng chọn bất kỳ bước nào đang bật, cho một hồ sơ cài đặt theo thứ tự bất kỳ. Bước bị vô hiệu hoá được bỏ qua.

<tv-preview name="component/stepper/nonLinear"></tv-preview>

```tsx
<Stepper
  autofocus
  interactive
  linear={false}
  steps={[
    { label: "Profile" },
    { label: "Avatar" },
    { label: "Parental controls", disabled: true },
    { label: "Language" },
  ]}
/>;
```

## Props

Nhận mọi prop của [Stepper của base](/base/stepper#props) trừ `stepStyle`, `stepTransition`, `fontFamily`, `fontSize`, `textColor`, `descriptionColor`, `connectorColor` và `completeConnectorColor` (`steps`, `current`, `defaultCurrent`, `onCurrentChange`, `linear`, `orientation`, `interactive`, `autofocus`, `disabled`, `labelPlacement`, `indicator`, `content`, `connector`, `connectorLength`, `stepGap`, `stepWidth`, `connectorInset`, `words`), cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Cỡ chữ và kích thước chỉ báo. |

## Trạng thái

| Trạng thái | Giao diện |
| --- | --- |
| đã xong | Chỉ báo trên `colors.secondary` với số thứ tự; đường kẻ sau nó màu `colors.primary`. |
| hiện tại | Chỉ báo trên `colors.primary` với `primaryForeground`; nhãn `colors.foreground`. |
| phía trước | Chỉ báo có viền (`colors.border` 2 px), nhãn `colors.mutedForeground`; đường kẻ `colors.border`. |
| lỗi | Chỉ báo trên `colors.destructive` với `"!"`; nhãn `colors.destructive`. |
| `$focus` (interactive) | Nền `colors.surface`, viền `focus.ringWidth` màu `colors.ring`. Không phóng to: kích thước giữ nguyên nên không có gì xung quanh dịch chuyển. Theme có `focus.scale` lớn hơn 1 sẽ làm nó to lên ([Theme](/components/theme)). |
| `$disabled` | Độ mờ 40% khi có `disabled`. |

## Focus và phím remote

Không có `interactive` thì stepper không nhận focus. Khi có:

- **Trái** / **Phải** (Lên / Xuống khi dọc) di chuyển giữa các bước chọn được.
- **OK** biến bước đang focus thành bước hiện tại.
- Focus đi vào ở bước hiện tại.

Khi con trỏ đang được dùng với một adapter ẩn dáng focus (`focusVisible` với `@tvui-kit/adapter-solidtv`), dáng của bước có focus cũng không được vẽ. Focus vẫn ở nguyên chỗ, và phím kế tiếp vẽ lại nó (xem [Host components](/base/host#dáng-focus-khi-dùng-con-trỏ)).

## Chuột và con trỏ

Khi [`usePointer`](/base/pointer) đang chạy và có `interactive`: **hover** đánh dấu một bước chọn được và **click** chuyển focus tới nó và biến nó thành bước hiện tại.

## Cảm ứng

**Chạm** hoạt động như click.

## Trợ năng

Một bước đọc `"Step 2 of 4, Plan, current"`, rồi tới mô tả; các trạng thái đọc là `complete`, `current`, `not started` và `needs attention`. Khi quy trình đi tiếp, hãy đọc bước mới bằng [`useAnnounce`](/base/host#dịch-vụ), vì stepper không interactive thì không được focus. `words` dịch câu đọc lên.

## Adapter

Chạy trên mọi adapter: nó chỉ được dựng từ các [host component](/base/host) và theme token, và tính kích thước nhãn bằng `measureText`. Với `@tvui-kit/adapter-solidtv`, chỉ báo tròn được vẽ qua các shader mặc định của @solidtv/solid (`registerDefaultShaders`).

## Theme token

`colors.primary`, `primaryForeground`, `secondary`, `secondaryForeground`, `destructive`, `destructiveForeground`, `foreground`, `mutedForeground`, `border`, `surface`, `ring`; `typography.fontFamily`, `sm` (số, mô tả), `sm`, `md`, `lg` (nhãn theo `size`); `spacing.xs`, `sm`, `xl` (đường kẻ); `radius.md`, `full`; `focus.ringWidth`, `focus.scale`; `motion.duration`, `motion.easing`.
