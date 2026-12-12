---
title: OTP Input
description: "Ô nhập mã một lần chưa có style: một hàng ô, mỗi ô một ký tự, cho mã đăng nhập và mã ghép nối."
group: Base
order: 21
---

`OtpInput` là ô nhập mã một lần chưa có style: một hàng ô, mỗi ô nhận một ký tự, dùng cho mã đăng nhập, mã PIN hay mã ghép nối TV. Nó là một điểm dừng focus. Gõ sẽ điền các ô và đi tiếp, Backspace lùi lại, Left và Right di chuyển caret, rồi chuyển focus khi đã ở một đầu. OK, một cú click hay một cú chạm mở bàn phím của nền tảng (bàn phím số cho mã số), và nội dung dán vào điền các ô từ caret. `onComplete` nhận mã khi ô cuối được điền.

Các ô được vẽ theo `look`; `renderCell` vẽ ô của riêng bạn.

## Import

```tsx
import { OtpInput, type OtpInputLook, type OtpCellState } from "@tvui-kit/base";
```

## Cách dùng

<tv-preview name="base/otp-input/usage"></tv-preview>

```tsx
<OtpInput label="Code" length={6} />;
```

### Giao diện

`look` đặt cỡ ô, khoảng cách, màu, viền và font. Với `groups`, `groupGap` nới rộng khoảng cách giữa các nhóm và `separator` vẽ một ký tự ở đó:

<tv-preview name="base/otp-input/look"></tv-preview>

```tsx
<OtpInput
  label="Code"
  length={6}
  groups={3}
  look={{
    cellWidth: 64,
    cellHeight: 80,
    radius: 40,
    cellColor: "#1e1b4bff",
    borderColor: "#312e81ff",
    activeColor: "#a855f7ff",
    separator: "-",
    fontSize: 40,
  }}
/>;
```

### Ô của riêng bạn

`renderCell` vẽ bên trong mỗi ô, từ `index`, `char`, việc ô có caret hay không (`active`) và việc ô nhập có focus hay không. Ở đây một mã PIN hiện các chấm và một vạch dưới caret:

<tv-preview name="base/otp-input/cells"></tv-preview>

```tsx
<OtpInput
  label="PIN"
  length={4}
  masked
  look={{
    cellColor: "#00000000",
    borderWidth: 0,
    activeBorderWidth: 0,
    gap: 24,
    cellWidth: 40,
  }}
  renderCell={(cell) => (
    <Box direction="column" align="center" gap={8}>
      <Box
        width={20}
        height={20}
        radius={10}
        color={cell.char ? "#fafafaff" : "#404040ff"}
      />
      <Box
        width={32}
        height={4}
        radius={2}
        color={cell.active ? "#3b82f6ff" : "#00000000"}
      />
    </Box>
  )}
/>;
```

### Nhãn của riêng bạn

Ô của base không vẽ nhãn: `label` chỉ được đọc lên. Hãy đặt một `Text` phía trên:

<tv-preview name="base/otp-input/label"></tv-preview>

```tsx
<Box direction="column" gap={16}>
  <Text fontSize={26} color="#a3a3a3ff">
    Enter the 4-digit code
  </Text>
  <OtpInput label="Code" length={4} onComplete={(code) => verify(code)} />
</Box>;
```

## Props

Mọi prop của [Focusable](/base/host#focusable) trừ `children`, `onKeyDown` và `onPointerDown`, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `length` | `number` | `6` | Số ô. |
| `value` | `string` | | Mã controlled. |
| `defaultValue` | `string` | `""` | Mã ban đầu khi uncontrolled. |
| `onValueChange` | `(code: string) => void` | | Mỗi thay đổi. |
| `onComplete` | `(code: string) => void` | | Ô cuối đã được điền. |
| `mode` | `"numeric" \| "alphanumeric"` | `"numeric"` | Ô nhận gì. Chữ cái được viết hoa. |
| `masked` | `boolean` | `false` | Các ô hiện `maskChar`; mã không được đọc lên. |
| `groups` | `number \| number[]` | | Số ô mỗi nhóm: `3` chia 6 ô thành 3 và 3, `[4, 4]` là hai nhóm 4 ô. |
| `clearOnFocus` | `boolean` | `false` | Xóa mã mỗi lần ô nhận focus, để gõ lại mã. |
| `readOnly` | `boolean` | `false` | Hiện mã; không gõ được. |
| `invalid` | `boolean` | `false` | Viền ô màu `invalidColor`. |
| `look` | `OtpInputLook` | | Giao diện các ô, bên dưới. |
| `renderCell` | `(cell: OtpCellState) => Element` | | Vẽ bên trong một ô: nhận `index`, `char`, `active` và `focused`. |

### `OtpInputLook`

| Khóa | Mặc định | Mô tả |
| --- | --- | --- |
| `cellWidth`, `cellHeight` | `56`, `72` | Cỡ một ô. |
| `gap`, `groupGap` | `12`, `gap * 3` | Khoảng cách giữa các ô, giữa các nhóm. |
| `fontFamily`, `fontSize` | font mặc định, `36` | Các ký tự. |
| `textColor`, `cellColor` | `#fafafaff`, `#262626ff` | Các ký tự, các ô. |
| `borderColor`, `activeColor`, `invalidColor` | `#525252ff`, `#3b82f6ff`, `#ef4444ff` | Viền ô, ô có caret (và caret), mã không hợp lệ. |
| `borderWidth`, `activeBorderWidth` | `2`, `3` | Độ dày viền. |
| `radius` | `12` | Bo góc ô. |
| `separator` | | Vẽ giữa các nhóm. |
| `maskChar` | `"•"` | Ký tự bị che. |

Logic mã nằm trong `@tvui-kit/core`, không có Solid: `otpInsert`, `otpBackspace`, `otpDelete`, `otpMove`, `otpChars`, `otpAccepts`, `otpGroups` và `otpLabel`.

## Trạng thái

| Trạng thái | Khi nào |
| --- | --- |
| `$focus` | Ô nhập có focus (trên `style`); ô có caret còn nhận `activeColor`. |
| `$disabled` | `disabled` là true. |
| không hợp lệ | `invalid`: viền màu `invalidColor`. |

## Focus và phím remote

| Phím | Hành động |
| --- | --- |
| **Enter** / OK | Mở bàn phím của nền tảng. |
| **Back** / **Escape** | Đóng bàn phím khi đang mở; nếu không thì không bị giữ lại. |
| Một chữ số (cả chữ cái khi alphanumeric) | Điền ô ở caret và đi tiếp; ở ô cuối thì đứng lại. |
| **Backspace** | Xóa ô ở caret, hoặc ô trước nếu ô này trống, và lùi lại. |
| **Delete** | Xóa ô ở caret; các ô sau dồn lên. |
| **Left** / **Right** | Di chuyển caret; ở ô đầu hay ô cuối thì chuyển focus. |
| **Home** / **End** | Ô đầu tiên, ô trống đầu tiên. |
| **Up** / **Down** | Không bị giữ lại: chúng chuyển focus. |

Caret không bao giờ đi quá ô trống đầu tiên, nên mã luôn được gõ theo thứ tự. Khi nhận focus, caret tới ô trống đầu tiên; với `clearOnFocus` thì mã bị xóa.

Khi con trỏ đang được dùng với một adapter ẩn dáng focus (`focusVisible` với `@tvui-kit/adapter-solidtv`), viền và con trỏ nhập của ô đang hoạt động (và `active`, `focused` trong `renderCell`) cũng không được vẽ. Focus vẫn ở nguyên chỗ, và phím kế tiếp vẽ lại nó (xem [Host components](/base/host#dáng-focus-khi-dùng-con-trỏ)).

## Chuột và con trỏ

Khi [`usePointer`](/base/pointer) đang chạy, rê chuột sẽ đánh dấu ô nhập. Bấm sẽ chuyển focus tới nó, đặt caret ở ô dưới con trỏ (hoặc ô trống đầu tiên, nếu ô đó ở trước) và mở bàn phím.

## Cảm ứng

Chạm làm như bấm, và bàn phím hiện chữ số với mã số. Mã dán từ tin nhắn, hoặc do bàn phím điện thoại gợi ý từ SMS, điền các ô từ caret: `"123 456"` và `"１２３４５６"` được dán thành `123456`, các ký tự khác bị bỏ.

## Trợ năng

Khi nhận focus, trình đọc màn hình đọc `"<label>, one-time code, 4 of 6 entered, 1 2 3 4"`, hoặc `"6 characters"` khi trống. Mã bị che không được đọc ra, chỉ đọc đã nhập bao nhiêu.

## Adapter

Cần `onKeyDown` và `onPointerDown` của `Focusable`, và phần nhập văn bản từ `useTextInput` cho bàn phím ảo và việc dán. Với `@tvui-kit/adapter-solidtv`, bàn phím của nền tảng là một input ẩn, nên điện thoại và việc dán của trình duyệt đều hoạt động.

## Theme token

Không có.
