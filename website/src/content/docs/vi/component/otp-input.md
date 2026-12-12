---
title: OTP Input
description: "Ô nhập mã một lần có style: một hàng ô cho mã đăng nhập, mã PIN và mã ghép nối TV."
group: Component
order: 31
---

`OtpInput` nhận một mã ngắn, mỗi ô một ký tự: mã gửi tới điện thoại để đăng nhập, mã PIN kiểm soát của phụ huynh, mã để ghép nối TV với một tài khoản. Nó là các ô của theme với nhãn phía trên và gợi ý hoặc lỗi phía dưới; ô có caret hiện vòng focus. Nó được xây dựng trên [OTP Input](/base/otp-input) của base.

Trên TV, ô nhập là một điểm dừng focus. Các phím số của remote điền các ô theo thứ tự, Backspace lùi lại và OK mở bàn phím ảo. Trên điện thoại, một cú chạm mở bàn phím số, và mã được dán (hoặc do bàn phím gợi ý từ SMS) điền mọi ô cùng lúc. `onComplete` nhận mã khi ô cuối được điền, nên có thể kiểm tra mã mà không cần thêm nút.

## Import

```tsx
import { OtpInput } from "@tvui-kit/component";
```

## Cách dùng

<tv-preview name="component/otp-input/usage"></tv-preview>

```tsx
<OtpInput label="Verification code" />;
```

### Controlled và độ dài

`length` đặt số ô (mặc định 6). `value` và `onValueChange` giữ mã trong state của bạn:

<tv-preview name="component/otp-input/controlled"></tv-preview>

```tsx
const [code, setCode] = createSignal("");

<OtpInput label="Code" length={4} value={code()} onValueChange={setCode} />;
```

### Che mã

`masked` hiện một chấm ở mỗi ô đã điền, cho mã PIN; trình đọc màn hình không đọc nó ra:

<tv-preview name="component/otp-input/masked"></tv-preview>

```tsx
<OtpInput label="PIN" length={4} masked defaultValue="12" />;
```

### Nhóm và chữ cái

`groups` chia các ô (`3` chia 6 ô thành 3 và 3; `[4, 4]` nêu từng nhóm), với khoảng cách rộng hơn giữa các nhóm và `separator` vẽ ở đó. `mode="alphanumeric"` nhận chữ cái và chữ số, viết hoa, cho mã ghép nối hoặc mã kích hoạt:

<tv-preview name="component/otp-input/groups"></tv-preview>

```tsx
<List orientation="vertical" gap={32}>
  <OtpInput label="Code" length={6} groups={3} />
  <OtpInput
    label="Activation code"
    length={8}
    groups={4}
    mode="alphanumeric"
    separator="-"
  />
</List>;
```

### Kích thước

`size` lấy cỡ ô và cỡ chữ từ thang `sm`, `md` (mặc định) và `lg` của theme:

<tv-preview name="component/otp-input/sizes"></tv-preview>

```tsx
<List orientation="vertical" gap={24}>
  <OtpInput size="sm" label="Small" length={4} />
  <OtpInput label="Medium (default)" length={4} />
  <OtpInput size="lg" label="Large" length={4} />
</List>;
```

### Gợi ý, lỗi và vô hiệu hóa

`description` là gợi ý phía dưới các ô. `error` làm viền ô đỏ và hiện thông báo của nó thay cho gợi ý. `disabled` làm mờ ô nhập và không nhận focus:

<tv-preview name="component/otp-input/states"></tv-preview>

```tsx
<List orientation="vertical" gap={24}>
  <OtpInput label="Code" length={4} description="Sent to +84 ••• 123" />
  <OtpInput
    label="Code"
    length={4}
    defaultValue="1234"
    error="That code is not right"
  />
  <OtpInput label="Code" length={4} defaultValue="12" disabled />
</List>;
```

### Xác minh và gửi lại

Kiểm tra mã trong `onComplete`. `clearOnFocus` làm trống ô mỗi lần nó nhận focus, nên sau một mã sai người dùng quay lại với các ô trống. Nút gửi lại với bộ đếm ngược là state của ứng dụng:

<tv-preview name="component/otp-input/verify"></tv-preview>

```tsx
const [status, setStatus] = createSignal("Enter the code we sent");
const [wrong, setWrong] = createSignal(false);
const [left, setLeft] = createSignal(30);
const timer = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
onCleanup(() => clearInterval(timer));

const check = async (code: string) => {
  const ok = await api.verify(code);
  setWrong(!ok);
  setStatus(ok ? "Verified" : "Wrong code, try again");
};

<List orientation="vertical" gap={24}>
  <OtpInput label="Code" clearOnFocus error={wrong()} onComplete={check} />
  <Box direction="row" gap={24} align="center">
    <Button disabled={left() > 0} onPress={() => (setLeft(30), api.resend())}>
      {left() > 0 ? `Resend in ${left()} s` : "Resend code"}
    </Button>
    <Text>{status()}</Text>
  </Box>
</List>;
```

## Props

Mọi prop của [OTP Input của base](/base/otp-input#props) trừ `invalid`, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `label` | `string` | | Chữ phía trên các ô, cũng được đọc lên. |
| `description` | `string` | | Gợi ý phía dưới các ô. |
| `error` | `string \| boolean` | | Viền ô đỏ, và thông báo phía dưới thay cho `description`. |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Cỡ ô và cỡ chữ theo thang của theme. |
| `separator` | `string` | | Vẽ giữa các nhóm. |
| `length` | `number` | `6` | Số ô. |
| `value`, `defaultValue` | `string` | | Mã, controlled hoặc ban đầu. |
| `onValueChange` | `(code: string) => void` | | Mỗi thay đổi. |
| `onComplete` | `(code: string) => void` | | Ô cuối đã được điền. |
| `mode` | `"numeric" \| "alphanumeric"` | `"numeric"` | Ô nhận gì. |
| `masked` | `boolean` | `false` | Chấm thay cho các ký tự. |
| `groups` | `number \| number[]` | | Số ô mỗi nhóm. |
| `clearOnFocus` | `boolean` | `false` | Làm trống mã mỗi lần nhận focus. |
| `disabled`, `readOnly` | `boolean` | `false` | |
| `look` | `OtpInputLook` | từ theme | Ghi đè giao diện các ô. |
| `renderCell` | `(cell: OtpCellState) => Element` | | Vẽ bên trong một ô. |

`otpInputLook(theme, size)` trả về giao diện mà ô nhập dùng, để bắt đầu một giao diện của riêng bạn.

## Trạng thái

| Trạng thái | Giao diện |
| --- | --- |
| bình thường | Các ô `colors.surface` với viền `colors.border` dày 2 px. |
| có focus | Ô có caret nhận vòng focus dày `focus.ringWidth` màu `colors.ring`; ô trống hiện một vạch caret. |
| lỗi | Viền ô `colors.destructive`, thông báo màu `colors.destructive`. |
| vô hiệu hóa | Độ mờ đục 40%. |

## Focus và phím remote

| Phím | Hành động |
| --- | --- |
| **0**–**9** (chữ cái khi alphanumeric) | Điền ô ở caret và đi tiếp. |
| **Backspace** | Xóa ô ở caret, hoặc ô trước, và lùi lại. |
| **Left** / **Right** | Di chuyển caret; ở ô đầu hay ô cuối thì chuyển focus. |
| **Enter** / OK | Mở bàn phím ảo. |
| **Back** | Đóng bàn phím khi đang mở; nếu không thì không bị giữ lại. |
| **Up** / **Down** | Chuyển focus. |
| **Home** / **End**, **Delete** | Ô đầu tiên, ô trống đầu tiên; xóa ô ở caret. |

Caret không bao giờ đi quá ô trống đầu tiên. Focus đặt nó ở đó (hoặc làm trống mã với `clearOnFocus`).

Khi con trỏ đang được dùng với một adapter ẩn dáng focus (`focusVisible` với `@tvui-kit/adapter-solidtv`), viền và con trỏ nhập của ô đang hoạt động cũng không được vẽ. Focus vẫn ở nguyên chỗ, và phím kế tiếp vẽ lại nó (xem [Host components](/base/host#dáng-focus-khi-dùng-con-trỏ)).

## Chuột và con trỏ

Khi [`usePointer`](/base/pointer) đang chạy, rê chuột sẽ đánh dấu ô nhập, và bấm sẽ chuyển focus tới nó, đặt caret ở ô dưới con trỏ và mở bàn phím.

## Cảm ứng

Chạm mở bàn phím số (bàn phím chữ khi alphanumeric). Mã được dán điền các ô từ caret, chữ số của mọi hệ chữ được đọc thành 0–9 và ký tự khác bị bỏ, nên `"123 456"` được dán trọn.

## Trợ năng

Khi nhận focus, trình đọc màn hình đọc `"Code, one-time code, 4 of 6 entered, 1 2 3 4"`, hoặc `"Code, one-time code, 6 characters"` khi trống; mã bị che chỉ đọc đã nhập bao nhiêu.

## Adapter

Chạy được trên mọi adapter có `onKeyDown` và `onPointerDown` của `Focusable`; bàn phím ảo và việc dán cần phần nhập văn bản của adapter, mà `@tvui-kit/adapter-solidtv` cung cấp.

## Theme token

`colors.surface`, `border`, `ring`, `foreground`, `mutedForeground`, `destructive`; `typography.fontFamily`, `sm` (nhãn, gợi ý), `sm`/`md`/`lg` (ô, cỡ chữ 1.25×); `spacing.sm` (chiều cao ô), `xs` (khoảng cách), `lg` (khoảng cách nhóm); `radius.md`; `focus.ringWidth`.
