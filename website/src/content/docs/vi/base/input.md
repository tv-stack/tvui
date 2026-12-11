---
title: Input
description: Ô nhập văn bản không style, và trạng thái ô nhập để tự xây ô của riêng bạn.
group: Base
order: 15
---

`Input` là một ô nhập văn bản không style: một điểm dừng focus sẽ chỉnh sửa văn bản khi người dùng bấm Enter hoặc click vào nó. Nó vẽ giá trị, placeholder, con trỏ nhập (caret) nhấp nháy và vùng chọn, cuộn để giữ caret trong tầm nhìn, và nhận văn bản từ remote, bàn phím, bàn phím ảo của nền tảng, chuột và cảm ứng: chạm để chỉnh sửa, kéo hoặc nhấn giữ để chọn. Bạn tự cho nó giao diện. `createTextField` là cùng trạng thái và hành vi đó nhưng không có phần tử nào, để vẽ một ô nhập theo cách của riêng bạn.

Bản thân các quy tắc chỉnh sửa (di chuyển theo ký tự và theo từ, xóa, bộ lọc, định dạng, hoàn tác, ngắt dòng) là các hàm thuần trong `@tvui-kit/core`, không có Solid bên trong: `editText`, `textKeyAction`, `filterEdit`, `applyFormat`, `wrapLines` và các hàm lịch sử.

## Import

```tsx
import {
  Input,
  createTextField,
  type InputProps,
  type TextField,
  type TextFieldProps,
} from "@tvui-kit/base";
```

## Cách dùng

Các ví dụ cho ô nhập một giao diện để khung và focus của nó hiện rõ:

<tv-preview name="base/input/usage"></tv-preview>

```tsx
<Input
  label="Name"
  placeholder="Enter your name"
  fontSize={30}
  textColor="#fafafaff"
  placeholderColor="#a3a3a3ff"
  caretColor="#3b82f6ff"
  style={{
    width: 720,
    padding: [12, 20],
    color: "#262626ff",
    radius: 12,
    border: { width: 2, color: "#404040ff" },
    $focus: { border: { width: 4, color: "#3b82f6ff" } },
  }}
/>;
```

Ở dạng controlled, nơi sở hữu giữ giá trị (`field` dưới đây là giao diện ở trên):

<tv-preview name="base/input/controlled"></tv-preview>

```tsx
const [name, setName] = createSignal("Grace");

<List orientation="vertical" gap={24}>
  <Input label="Name" value={name()} onValueChange={setName} style={field} />
  <Text>{`${name().length} characters`}</Text>
</List>;
```

Dạng che, cho mật khẩu: mọi ký tự được vẽ bằng `maskChar`, sao chép và cắt bị từ chối. Click vào bất kỳ đâu trong ô để đặt caret:

<tv-preview name="base/input/masked"></tv-preview>

```tsx
<Input label="Password" masked defaultValue="password123" style={field} />;
```

Nhiều dòng: Enter xuống dòng và văn bản tự ngắt theo độ rộng của ô. Ô hiện `rows` dòng và lớn tới `maxRows`, sau đó cuộn:

<tv-preview name="base/input/multiline"></tv-preview>

```tsx
<Input
  label="Notes"
  multiline
  rows={2}
  maxRows={5}
  defaultValue="Enter breaks the line; the field grows up to five lines."
  style={{ ...field, width: 900 }}
/>;
```

### Ô nhập của riêng bạn trên `createTextField`

Một mã PIN bốn chữ số được vẽ thành các ô vuông. Trạng thái ô nhập lo các phím, bàn phím của nền tảng, bộ lọc và giá trị; phần hiển thị chỉ việc vẽ:

<tv-preview name="base/input/custom"></tv-preview>

```tsx
function Pin(props: TextFieldProps & { label: string }) {
  const measure = useMeasureText();
  const pin = createTextField(
    merge(props, { maxLength: 4, pattern: /^\d*$/, inputMode: "numeric" }),
    {
      measure: (t) => measure(t, { fontSize: 40 }),
      width: () => 0,
      lineHeight: () => 52,
      rows: () => 1,
      maskChar: () => "•",
    },
  );
  return (
    <Focusable
      label={`${props.label}, ${pin.value().length} of 4 digits`}
      direction="row"
      gap={16}
      onPress={() => pin.startEditing()}
      onKeyDown={pin.onKeyDown}
      onPointerDown={() => (pin.startEditing(), true)}
      onFocusChange={pin.onFocusChange}
    >
      <Repeat count={4}>
        {(i) => (
          <Box width={72} height={88} justify="center" align="center">
            <Text fontSize={40}>{pin.value()[i] ?? ""}</Text>
          </Box>
        )}
      </Repeat>
    </Focusable>
  );
}
```

## Props

`Input` nhận mọi prop của [Focusable](/base/host#focusable) trừ `children`, `onPress`, `onKeyDown`, `onPointerDown`, `onPointerMove` và `onPointerUp` (`label`, `disabled`, `autofocus`, `onFocusChange`, `style`, `width`, `padding` và các prop khác), mọi prop của `createTextField` bên dưới, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `prefix`, `suffix` | `Element` | | Vẽ bên trong ô, trước và sau văn bản. |
| `fontFamily` | `string` | của adapter | Font của văn bản. |
| `fontSize` | `number` | `30` | Cỡ chữ. |
| `lineHeight` | `number` | `fontSize * 4 / 3` | Chiều cao một dòng, và của vùng văn bản trong ô một dòng. |
| `textColor` | `Color` | của adapter | Màu của giá trị. |
| `placeholderColor` | `Color` | | Màu của placeholder. |
| `caretColor` | `Color` | | Màu của caret. |
| `selectionColor` | `Color` | | Màu tô vùng chọn, phía sau văn bản. |
| `handleColor` | `Color` | `caretColor` | Màu các tay nắm vùng chọn mà một lần chọn bằng cảm ứng hiện ra dưới văn bản. |
| `caretWidth` | `number` | `3` | Độ rộng của caret. |
| `caretBlink` | `number \| false` | `500` | Số mili giây mỗi pha nhấp nháy, hoặc `false` để caret đứng yên. |
| `maskChar` | `string` | `"•"` | Ký tự dùng để vẽ giá trị bị che. |
| `rows` | `number` | `3` | Số dòng một ô nhiều dòng hiện. |
| `maxRows` | `number` | `rows` | Ô nhiều dòng lớn dần theo văn bản tới bấy nhiêu dòng, sau đó cuộn. |
| `invalid` | `boolean` | `false` | Đọc giá trị là không hợp lệ. |
| `description` | `string` | | Được đọc sau giá trị: một gợi ý, hoặc điều gì đang sai. |
| `fieldRef` | `(field: TextField) => void` | | Nhận trạng thái và thao tác của ô nhập. |

Khi không có `height`, ô cao bằng các dòng của nó cộng padding theo chiều dọc.

### `createTextField(props, view, options?)`

Trạng thái và hành vi của một ô nhập văn bản, không có phần tử nào. Hãy gọi nó bên trong một component. `props` (`TextFieldProps`, mà `Input` cũng nhận):

| Prop | Kiểu | Mô tả |
| --- | --- | --- |
| `value` | `string` | Giá trị controlled. Ô chỉ thay đổi khi bạn cập nhật nó từ `onValueChange`. |
| `defaultValue` | `string` | Giá trị ban đầu khi uncontrolled. |
| `onValueChange` | `(value, unformatted) => void` | Mỗi lần chỉnh sửa; khi có `format`, tham số thứ hai là giá trị không có định dạng. |
| `placeholder` | `string` | Hiện khi giá trị trống. |
| `disabled` | `boolean` | Không focus, không chỉnh sửa. |
| `readOnly` | `boolean` | Có caret và vùng chọn, có thể sao chép, từ chối chỉnh sửa. |
| `masked` | `boolean` | Mật khẩu: được vẽ che đi, từ chối sao chép và cắt, dùng bàn phím mật khẩu. |
| `maxLength` | `number` | Văn bản gõ và dán bị cắt cho vừa. Đếm ký tự như người đọc thấy, nên một emoji là một ký tự. |
| `pattern` | `RegExp` | Mọi giá trị phải khớp với nó (kiểm tra cả giá trị: `/^\d*$/`); chỉnh sửa làm sai mẫu sẽ bị từ chối. |
| `allow` | `(value) => boolean` | Chỉnh sửa làm nó trả về false sẽ bị từ chối. |
| `format` | `string \| NumberFormat` | Định hình giá trị khi gõ: `9` một chữ số, `A` một chữ cái, `*` một chữ cái hoặc chữ số, `\` giữ nguyên ký tự kế tiếp, phần còn lại được chèn sẵn cho bạn; hoặc `{ type: "number", separator?, decimal?, decimals?, negative? }`. |
| `inputMode` | `"text" \| "numeric" \| "decimal" \| "email" \| "tel" \| "url" \| "search"` | Bàn phím ảo cần yêu cầu. Mặc định: theo `format`, nếu không thì `"text"`. |
| `multiline` | `boolean` | Nhiều dòng: Enter xuống dòng, Up và Down di chuyển giữa các dòng. |
| `clearOnEscape` | `boolean` | Back hoặc Escape xóa giá trị trước khi kết thúc chỉnh sửa. |
| `onSubmit` | `(value) => void` | Enter khi đang chỉnh sửa một dòng (Ctrl+Enter với nhiều dòng); sau đó kết thúc chỉnh sửa. |
| `onEditingChange` | `(editing) => void` | Bắt đầu hoặc kết thúc chỉnh sửa. |
| `onPaste` | `(text) => boolean \| void` | Văn bản được dán trước khi chèn; trả về `true` để không chèn gì. |

`view` (`TextFieldView`) cho ô nhập biết văn bản được bố trí ra sao: `measure(text)` là độ rộng một đoạn văn bản theo font của ô (lấy từ [`useMeasureText`](/base/host#dịch-vụ)), `width()` là độ rộng vùng văn bản (0 khi không bao giờ cuộn), `lineHeight()`, `rows()` số dòng hiện cùng lúc, `maskChar()` và `margin()` tùy chọn, khoảng chừa giữa caret và mép khi cuộn. `options.caretBlink` là một accessor cho pha nhấp nháy tính bằng mili giây, hoặc `false`.

Nó trả về một `TextField`:

| Thành phần | Mô tả |
| --- | --- |
| `value()`, `selection()`, `editing()` | Giá trị, vùng chọn (`{ anchor, focus }`, chỉ số trong chuỗi) và việc có đang chỉnh sửa hay không. |
| `display()`, `lines()` | Giá trị như được vẽ (che hay không), và chia theo dòng (`{ start, end, text }`). |
| `rows()` | Số dòng cần hiện: chiều cao của ô nhiều dòng tính theo dòng. |
| `caret()`, `selectionRects()` | Hình chữ nhật của caret và của vùng chọn, mỗi dòng một hình, theo tọa độ nội dung. |
| `scroll()` | `{ x, y }` để dời nội dung, giữ caret trong tầm nhìn. |
| `caretOn()` | Caret nhấp nháy có đang ở pha hiện hay không. |
| `startEditing(selection?)`, `stopEditing()` | Bắt đầu chỉnh sửa (caret ở cuối, hoặc theo vùng chọn) và kết thúc. |
| `setValue(value)`, `select(selection?)` | Đặt giá trị như một chỉnh sửa có thể hoàn tác (một nút xóa), và chọn một đoạn hoặc tất cả. |
| `handles()` | `{ start, end }`, hình chữ nhật của caret ở mỗi đầu của vùng chọn tạo bằng cảm ứng, theo tọa độ nội dung, hoặc `null`: chỗ để vẽ các tay nắm vùng chọn. |
| `onKeyDown`, `onPointerDown`, `onPointerMove`, `onPointerUp`, `onFocusChange` | Các trình xử lý cho `Focusable` chứa ô nhập. Các trình xử lý con trỏ nhận điểm theo tọa độ của vùng văn bản (trừ đi padding và tiền tố). |

## Trạng thái

| Trạng thái | Khi nào |
| --- | --- |
| `$focus` | Ô nhập có focus, dù có đang chỉnh sửa hay không. |
| `$disabled` | `disabled` là true. |

Việc chỉnh sửa không có trạng thái riêng: hãy tạo style từ `onEditingChange`, hoặc đọc `editing()` qua `fieldRef`.

## Focus và phím remote

Khi ô nhập có focus nhưng chưa chỉnh sửa, các phím mũi tên di chuyển focus, và ô nhập là một điểm dừng như một nút.

| Phím | Không chỉnh sửa | Đang chỉnh sửa |
| --- | --- | --- |
| **Enter** / OK | Bắt đầu chỉnh sửa, caret ở cuối. | Một dòng: `onSubmit`, rồi kết thúc chỉnh sửa. Nhiều dòng: xuống dòng; Ctrl+Enter gửi đi. |
| **Back** / **Escape** | Không giữ lại: ứng dụng nhận phím. | Kết thúc chỉnh sửa, giữ giá trị (với `clearOnEscape`, xóa giá trị trước). |
| **Left** / **Right** | Di chuyển focus. | Di chuyển caret. |
| **Up** / **Down** | Di chuyển focus. | Một dòng: di chuyển focus, và kết thúc chỉnh sửa. Nhiều dòng: di chuyển giữa các dòng, giữ nguyên cột của caret; vượt qua dòng đầu hoặc cuối thì di chuyển focus. |
| Một ký tự | Bắt đầu chỉnh sửa và gõ ký tự đó. | Thay vùng chọn bằng ký tự đó. |
| **Backspace**, **Delete** | | Xóa ký tự (hoặc vùng chọn) trước hoặc sau caret. |

Với bàn phím: Shift+mũi tên, Shift+Home và Shift+End để chọn; Ctrl hoặc Alt với các mũi tên, Backspace và Delete làm việc theo từ; Home và End tới hai đầu dòng, Ctrl+Home và Ctrl+End tới hai đầu giá trị; Ctrl+A chọn tất cả; Ctrl+Z, Ctrl+Y và Ctrl+Shift+Z hoàn tác và làm lại (văn bản gõ được hoàn tác theo từng đợt); Ctrl+C, Ctrl+X và Ctrl+V dùng clipboard. Trên Mac, Cmd thay cho Ctrl, và Cmd với các mũi tên tới hai đầu. Tab được để lại cho ứng dụng.

## Chuột và con trỏ

Khi [`usePointer`](/base/pointer) đang chạy:

- **Rê chuột** chuyển focus tới ô nhập.
- **Nhấn** focus ô, bắt đầu chỉnh sửa và đặt caret ở ký tự dưới con trỏ, kể cả khi đã cuộn hay ngắt dòng.
- **Kéo** chọn từ chỗ bắt đầu nhấn tới con trỏ, theo cả hai chiều; vượt ra ngoài mép ô thì chọn tới đầu hoặc cuối, và ô một dòng cuộn theo.
- **Shift+click** mở rộng vùng chọn từ điểm neo của nó.
- **Double click** chọn một từ (cả giá trị với ô bị che), và kéo tiếp từ đó mở rộng vùng chọn theo từng từ trọn vẹn. **Triple click** chọn tất cả.
- **Bị vô hiệu hóa:** ô bị vô hiệu hóa bỏ qua hover, nhấn và chạm.

Trong khi đang giữ một lần kéo, rê chuột không chuyển focus sang component khác.

## Cảm ứng và vùng chọn

Trên điện thoại hoặc màn hình cảm ứng, khi [`usePointer`](/base/pointer) đang chạy:

- **Chạm** focus ô, bắt đầu chỉnh sửa với caret dưới ngón tay, và mở bàn phím ảo. Ô nhập mở phần nhập văn bản của nền tảng ngay trong lúc xử lý cú chạm, đó là lúc iOS Safari và Android Chrome cho phép bàn phím hiện lên. Chạm vào ô đang chỉnh sửa thì di chuyển caret.
- **Chạm hai lần** chọn một từ; **chạm ba lần** chọn tất cả.
- **Nhấn giữ** (nửa giây, `LONG_PRESS` tính bằng mili giây) chọn từ dưới ngón tay, cả giá trị với ô bị che, và hiện một **tay nắm vùng chọn** ở mỗi đầu. Giữ ngón tay và kéo để mở rộng vùng chọn; nhấc tay lên thì bắt đầu chỉnh sửa với vùng chọn đó.
- **Tay nắm:** kéo một tay nắm để dời đầu đó của vùng chọn; đầu kia đứng yên. Một phím, văn bản được gõ hoặc một lần nhấn chuột sẽ ẩn chúng. Vẽ chúng bằng `handleColor`, hoặc từ `handles()` trong một ô nhập của riêng bạn.
- **Cuộn:** ngón tay di chuyển trước khi kịp nhấn giữ là một lần cuộn. Trang cuộn và ô nhập không thay đổi gì.

Vùng chọn luôn khớp với phần nhập văn bản của nền tảng, nên thao tác sao chép, cắt và dán của bàn phím ảo và của hệ thống đều tác động lên nó, và các phím clipboard của chính ô nhập vẫn hoạt động như trước.

## Trợ năng

Khi nhận focus, trình đọc màn hình đọc nhãn, loại ô, trạng thái và giá trị, rồi đến `invalid` và `description`: `"Name, text field, Ada"`, `"Password, password field, 11 characters"` (giá trị bị che không bao giờ được đọc), `"Notes, text area, read only, empty"`. Ô trống thì đọc placeholder. Khi bắt đầu chỉnh sửa, nó đọc `"Editing"`.

## Adapter

Ngoài các host component, `Input` cần ba thứ từ adapter: `onKeyDown` và các trình xử lý con trỏ của `Focusable` (`onPointerDown`, rồi `onPointerMove` và `onPointerUp` cho lần nhấn mà nó nhận), `onLayout` của `Box` (để đặt văn bản vừa giữa tiền tố và hậu tố), và `measureText`. Có thêm `openTextInput` thì việc chỉnh sửa mở phần nhập văn bản của nền tảng: ô nhập đưa cho nó giá trị và vùng chọn, rồi nhận lại những gì bàn phím ảo, bộ gõ (soạn chữ, như tiếng Việt hay tiếng Hàn) hoặc thao tác dán đưa vào. Adapter trả về `null` ở nơi không có thứ đó, và khi đó ô nhập tự nhận phím, với một clipboard của riêng nó.

`@tvui-kit/adapter-solidtv` đo bằng số đo font của renderer và mở một DOM `<input>` ẩn, trong suốt (một `<textarea>` cho nhiều dòng) với `inputmode` được yêu cầu, giúp hiện bàn phím ảo trên TV và điện thoại. Nó ánh xạ các phím Back của remote (webOS `GoBack` 461, Tizen `XF86Back` 10009) thành `"Back"`. Con trỏ của nó đưa các lần nhấn, di chuyển và nhả bằng chuột và cảm ứng tới ô nhập, giữ cho việc kéo chọn không cuộn trang, và ngăn canvas của ứng dụng phóng to khi chạm hai lần hoặc hiện menu nhấn giữ của trình duyệt.

## Theme token

Không có.
