---
title: Radio
description: "Một lựa chọn trong một nhóm: radio chưa có style và trạng thái của nhóm."
group: Base
order: 16
---

`RadioGroup` và `Radio` là các radio chưa có style: một nhóm giữ một giá trị, và mỗi radio là một focusable mà **OK**, một cú click hay một cú chạm sẽ chọn khi `value` của nó được chọn. Nhóm là một nhóm focus (một [List](/base/list)), nên D-pad di chuyển giữa các radio của nó và focus đi vào sẽ tới radio đang được chọn. `createRadioGroup` và `useRadioGroup` là cùng trạng thái đó nhưng không kèm phần tử, để bạn làm radio theo giao diện của riêng mình.

## Import

```tsx
import {
  Radio,
  RadioGroup,
  createRadioGroup,
  useRadioGroup,
  type RadioProps,
} from "@tvui-kit/base";
```

## Cách dùng

Giao diện đến từ các props bạn truyền vào. Một radio mang trạng thái `$pressed` khi nó được chọn:

<tv-preview name="base/radio/usage"></tv-preview>

```tsx
const choice = {
  color: "#262626ff",
  radius: 12,
  border: { width: 0, color: "#3b82f6ff" },
  $focus: { border: { width: 4, color: "#3b82f6ff" } },
  $pressed: { color: "#3b82f6ff" },
};

<RadioGroup defaultValue="auto" gap={16}>
  <Radio value="auto" label="Auto" width={240} height={64} style={choice}>
    <Text>Auto</Text>
  </Radio>
  <Radio value="hd" label="1080p" width={240} height={64} style={choice}>
    <Text>1080p</Text>
  </Radio>
  <Radio value="sd" label="720p" width={240} height={64} style={choice}>
    <Text>720p</Text>
  </Radio>
</RadioGroup>;
```

### Controlled

<tv-preview name="base/radio/controlled"></tv-preview>

```tsx
const [side, setSide] = createSignal("left");

<RadioGroup
  orientation="horizontal"
  value={side()}
  onValueChange={setSide}
  gap={16}
>
  {["left", "center", "right"].map((s) => (
    <Radio value={s} label={s} width={200} height={64} style={choice}>
      <Text>{s}</Text>
    </Radio>
  ))}
</RadioGroup>;
```

### Radio của riêng bạn

`useRadioGroup()` đưa trạng thái của nhóm cho một radio, để nó tự vẽ dấu chọn:

<tv-preview name="base/radio/custom"></tv-preview>

```tsx
function Dot(props: RadioProps<string> & { text: string }) {
  const group = useRadioGroup<string>();
  const on = () => group?.value() === props.value;
  return (
    <Radio {...props} height={56} gap={16} style={look}>
      <Box
        width={32}
        height={32}
        radius={16}
        border={{ width: 3, color: on() ? "#3b82f6ff" : "#737373ff" }}
      >
        <Box
          x={8}
          y={8}
          width={16}
          height={16}
          radius={8}
          color="#3b82f6ff"
          alpha={on() ? 1 : 0}
        />
      </Box>
      <Text>{props.text}</Text>
    </Radio>
  );
}

<RadioGroup defaultValue="cc" gap={8}>
  <Dot value="off" label="Off" text="Off" />
  <Dot value="cc" label="English (CC)" text="English (CC)" />
  <Dot value="vi" label="Vietnamese" text="Vietnamese" />
</RadioGroup>;
```

### Radio đứng riêng

Ngoài nhóm, một radio tự giữ trạng thái qua `checked`, `defaultChecked` và `onCheckedChange`. Một lần bấm sẽ chọn nó; chỉ nơi sở hữu mới bỏ chọn được nó:

<tv-preview name="base/radio/alone"></tv-preview>

```tsx
const [agreed, setAgreed] = createSignal(false);

<Radio
  label="I accept the terms"
  checked={agreed()}
  onCheckedChange={setAgreed}
  width={420}
  height={64}
  style={choice}
>
  <Text>{agreed() ? "Accepted" : "Accept the terms"}</Text>
</Radio>;
```

## Props

### RadioGroup

Mọi prop của [List](/base/list) trừ `selected` và `onSelectedChange`, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `value` | `V \| null` | | Giá trị controlled. `null` nghĩa là không chọn radio nào. |
| `defaultValue` | `V \| null` | | Giá trị ban đầu khi uncontrolled. |
| `onValueChange` | `(value: V) => void` | | Được gọi với giá trị của radio được chọn bằng OK, một cú click hay một cú chạm (hoặc bằng focus, với `followFocus`). |
| `disabled` | `boolean` | `false` | Vô hiệu hóa mọi radio của nhóm. |
| `followFocus` | `boolean` | `false` | Chọn radio nhận được focus. Trên TV mặc định tốt hơn: phím mũi tên chỉ di chuyển focus. |
| `orientation` | `"vertical" \| "horizontal"` | `"vertical"` | Như ở List. |

### Radio

Mọi prop của [Focusable](/base/host#focusable) trừ `onPress`, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `value` | `V` | | Giá trị của nó trong nhóm. |
| `label` | `string` | | Được đọc lên cùng trạng thái và vị trí trong nhóm. |
| `description` | `string` | | Được đọc sau trạng thái. |
| `checked` | `boolean` | | Đứng riêng: trạng thái controlled. |
| `defaultChecked` | `boolean` | `false` | Đứng riêng: trạng thái ban đầu. |
| `onCheckedChange` | `(checked: boolean) => void` | | Đứng riêng: được gọi với `true` khi một lần bấm chọn nó. |
| `disabled` | `boolean` | `false` | Bỏ qua OK và con trỏ, bị bỏ qua khi điều hướng; `disabled` của nhóm cũng tính. |

### `createRadioGroup(props)` và `useRadioGroup()`

`createRadioGroup` nhận các prop trạng thái của nhóm và trả về context mà một `RadioGroup` cung cấp: `value()`, `select(value)`, `disabled()`, `followFocus()`, `count()`, `checkedIndex()` và `register(value)`, hàm mà một radio gọi để tự đăng ký (nó trả về accessor vị trí của radio và một hàm để gỡ nó ra). `useRadioGroup()` trả về context của nhóm gần nhất, hoặc `null` khi nằm ngoài nhóm. Câu đọc lên là `radioLabel(label, state)` trong `@tvui-kit/core`, không dùng Solid.

## Trạng thái

| Trạng thái | Khi nào |
| --- | --- |
| `$pressed` | Radio đang được chọn. |
| `$focus` | Radio đang có focus. |
| `$disabled` | Radio, hoặc nhóm của nó, bị vô hiệu hóa. |

## Focus và phím remote

- **Phím mũi tên** theo hướng của nhóm di chuyển giữa các radio, bỏ qua radio bị vô hiệu hóa; qua hai đầu focus rời khỏi nhóm (với `wrap`, nó quay vòng).
- **Enter** / OK chọn radio đang có focus. Bấm lại radio đang được chọn không đổi gì.
- Focus đi vào nhóm sẽ tới radio đang được chọn: List của nhóm được báo vị trí của nó.
- **Back** không bị giữ lại.

## Chuột và con trỏ

Khi [`usePointer`](/base/pointer) đang chạy, rê chuột lên một radio sẽ đánh dấu nó, và một cú click hay một cú chạm sẽ chuyển focus tới nó và chọn nó, cùng con đường với OK; con lăn di chuyển focus trong nhóm. Radio bị vô hiệu hóa bỏ qua con trỏ.

## Trợ năng

Khi nhận focus, trình đọc màn hình đọc `"<label>, radio button, selected"` hoặc `"not selected"`, rồi vị trí trong nhóm (`"2 of 3"`), `"disabled"` và `description`. Một radio đếm vị trí của nó trong các radio của nhóm theo thứ tự chúng được mount. Không có `label` thì không có gì được đọc.

## Adapter

Chạy được trên mọi adapter: nhóm là List của adapter và mỗi radio là một Focusable của nó. Nhóm đặt `selected` của List khi radio được chọn thay đổi, và mọi adapter coi đó là phần tử con mà focus đi vào.

## Theme token

Không có.
