---
title: Grid Layout
description: Một dashboard không style gồm các mục trên lưới, di chuyển theo không gian và, khi chọn dùng, sửa bằng remote hoặc con trỏ.
group: Base
order: 47
---

`GridLayout` đặt các mục trên một lưới gồm các cột bằng nhau và các hàng cao cố định: một màn hình chính với các ô, một dashboard widget. Mỗi `GridItem` lấp một vùng (một cột, một hàng và số cột, số hàng nó chiếm). Các phím mũi tên đưa focus tới mục ở phía đó, và rời lưới ở mép.

Với một editor từ `@tvui-kit/base/grid-layout/edit`, người dùng sắp xếp lại lưới: OK nhấc một mục lên, các phím mũi tên di chuyển và đổi cỡ nó, các mục khác nhường chỗ. Con trỏ kéo các mục và góc của chúng. Editor là một module riêng: một lưới chỉ để hiển thị không mang nó theo.

## Import

```tsx
import { GridItem, GridLayout, type GridArea } from "@tvui-kit/base";
// Only for editing:
import { gridEditor } from "@tvui-kit/base/grid-layout/edit";
```

## Cách dùng

<tv-preview name="base/grid-layout/usage"></tv-preview>

```tsx
const areas: GridArea[] = [
  { id: "a", col: 0, row: 0, colSpan: 2, rowSpan: 2 },
  { id: "b", col: 2, row: 0 },
  { id: "c", col: 3, row: 0 },
  { id: "d", col: 2, row: 1, colSpan: 2 },
];

<GridLayout
  cols={4}
  width={1200}
  rowHeight={240}
  gap={24}
  defaultAreas={areas}
  autofocus
>
  <GridItem id="a" label="Now playing" style={look}>
    <Text>Now playing</Text>
  </GridItem>
  <GridItem id="b" label="Weather" style={look}>
    <Text>Weather</Text>
  </GridItem>
  <GridItem id="c" label="Clock" style={look}>
    <Text>Clock</Text>
  </GridItem>
  <GridItem id="d" label="News" style={look}>
    <Text>News</Text>
  </GridItem>
</GridLayout>;
```

`look` là một style box có viền `$focus`. Từ Now playing, Phải tới Weather và Xuống rời lưới; từ News, Trái quay về Now playing. Lưới cao bằng số hàng của nó (`minRows` giữ các hàng trống).

### Chỉnh sửa

<tv-preview name="base/grid-layout/editing"></tv-preview>

```tsx
const [layout, setLayout] = createSignal(areas);
const [edit, setEdit] = createSignal(true);

<List orientation="vertical" gap={32} autofocus>
  <Button
    style={{ ...look, width: 280, height: 64 }}
    onPress={() => setEdit((e) => !e)}
  >
    <Text>{edit() ? "Done" : "Edit layout"}</Text>
  </Button>
  <GridLayout
    cols={4}
    width={1200}
    rowHeight={200}
    gap={24}
    areas={layout()}
    onAreasChange={setLayout}
    editor={gridEditor()}
    editing={edit()}
    placeholder={(r) => (
      <Box
        x={r.x}
        y={r.y}
        width={r.width}
        height={r.height}
        radius={12}
        color="#3b82f64d"
      />
    )}
  >
    <Tiles />
  </GridLayout>
</List>;
```

`<Tiles />` thay cho bốn mục của ví dụ đầu. Khi `editing` bật, OK không còn bấm mục nữa:

1. **OK** nhấc mục đang focus lên (trạng thái `$pressed`). Các phím mũi tên di chuyển nó từng ô; mục cản đường đổi chỗ với nó hoặc dời xuống, các mục còn lại nổi lên.
2. **OK** lần nữa chuyển sang đổi cỡ: Phải và Xuống làm nó lớn hơn, Trái và Lên làm nhỏ lại.
3. **OK** lần thứ ba thả nó: `onAreasChange` nhận bố cục mới. **Back** đặt nó về chỗ cũ.

Shift cùng một phím mũi tên đổi cỡ mục đang focus ngay. `placeholder` vẽ chỗ mục sẽ rơi xuống. Tắt `editing` sẽ bỏ một lần nhấc đang dở.

`gridEditor(options)` nhận:

| Tuỳ chọn | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `compact` | `"vertical" \| "horizontal" \| "none"` | `"vertical"` | Các mục nổi về đâu sau một lần sửa: lên trên, sang trái, hay đứng yên. |
| `preventCollision` | `boolean` | `false` | Từ chối một lần sửa đè lên mục khác, thay vì đẩy mục đó đi. |
| `maxRows` | `number` | | Số hàng lưới không được vượt quá. |
| `grip` | `number` | `48` | Góc, tính bằng pixel, nơi bấm con trỏ để đổi cỡ. |

Một vùng có `locked: true` không bị di chuyển cũng không bị đẩy đi; `minColSpan`, `maxColSpan`, `minRowSpan` và `maxRowSpan` giới hạn việc đổi cỡ của nó.

### Phép tính bố cục

Phép tính của lưới nằm trong `@tvui-kit/core`: `gridRect` (vị trí một vùng tính bằng pixel), `gridCellAt` (ô dưới một điểm), `gridNeighbor` (mục một phím mũi tên đi tới) và `gridReadingOrder`. Phần chỉnh sửa nằm trong `@tvui-kit/core/grid-edit`: `moveArea`, `resizeArea`, `compactAreas`, và `reflowAreas`, sắp lại một bố cục trên ít cột hơn (một màn hình hẹp hơn):

```tsx
import { reflowAreas } from "@tvui-kit/core/grid-edit";

const narrow = reflowAreas(areas, 2);
```

## Props

### GridLayout

Mọi prop của [Box](/base/host#box) trừ `height`, cộng thêm:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `areas` | `GridArea[]` | | Vị trí mỗi mục, theo `id` (có kiểm soát). |
| `defaultAreas` | `GridArea[]` | | Bố cục ban đầu (không kiểm soát). Đọc một lần. |
| `onAreasChange` | `(areas: GridArea[]) => void` | | Được gọi với bố cục một lần sửa để lại. |
| `cols` | `number` | `12` | Số cột. |
| `width` | `number` | | Chiều rộng lưới. |
| `rowHeight` | `number` | | Chiều cao một hàng. |
| `gap` | `number` | `0` | Khoảng cách giữa các cột và các hàng. |
| `minRows` | `number` | | Lưới cao ít nhất bấy nhiêu hàng. |
| `motion` | `Motion \| false` | 200 ms | Cách các mục trượt tới chỗ mới. |
| `editor` | `GridEditor` | | `gridEditor()`: cho phép sửa lưới. Đọc một lần. |
| `editing` | `boolean` | `false` | Khi có editor: các mục được di chuyển và đổi cỡ thay vì được bấm. |
| `placeholder` | `(rect: GridRect) => Element` | | Vẽ chỗ mục đang sửa sẽ rơi xuống. |
| `autofocus` | `boolean` | `false` | Mục đầu tiên nhận focus khi mount. |

### GridArea

| Trường | Kiểu | Mô tả |
| --- | --- | --- |
| `id` | `string` | Mục mà nó thuộc về. |
| `col`, `row` | `number` | Cột và hàng đầu tiên, từ 0. |
| `colSpan`, `rowSpan` | `number` | Số cột và hàng nó chiếm. Mặc định 1. |
| `minColSpan`, `maxColSpan`, `minRowSpan`, `maxRowSpan` | `number` | Giới hạn khi đổi cỡ. |
| `locked` | `boolean` | Không bị di chuyển, đổi cỡ hay đẩy đi bởi một lần sửa. |

### GridItem

Mọi prop của [Focusable](/base/host#focusable) trừ `x`, `y`, `width` và `height`, cộng thêm `id`: vùng nó lấp. Một mục không có vùng thì bị ẩn.

### useGridLayout

`useGridLayout()` trả về trạng thái của lưới gần nhất: `areas()` (bố cục đang hiển thị, bản xem trước khi đang sửa), `metrics()`, `editing()`, `active()` (mục đang sửa và đang di chuyển hay đổi cỡ) và `rect(id)` (chỗ một mục được vẽ).

## Trạng thái

| Trạng thái | Khi nào |
| --- | --- |
| `$focus` | Mục có focus. |
| `$pressed` | Mục đang được nhấc lên hoặc kéo. |
| `$disabled` | Đặt `disabled`. |

## Focus và phím remote

| Phím | Hành động |
| --- | --- |
| Phím mũi tên | Đưa focus tới mục gần nhất ở phía đó, ưu tiên mục thẳng hàng. Ở mép, phím được chuyển tiếp. |
| OK (Enter) | Bấm mục. Khi đang sửa: nhấc lên, chuyển sang đổi cỡ, thả xuống. |
| Phím mũi tên, khi đang nhấc | Di chuyển mục một ô, hoặc đổi cỡ nó. |
| Shift + phím mũi tên, khi đang sửa | Đổi cỡ mục đang focus ngay. |
| Back, Escape, khi đang nhấc | Đặt mục về chỗ cũ. |

## Chuột và con trỏ

Một cú click chuyển focus tới mục và bấm nó; di chuột lên đánh dấu nó. Khi đang sửa, kéo một mục để di chuyển nó (nó đi theo con trỏ, các mục khác nhường chỗ) và kéo góc dưới bên phải để đổi cỡ. Thả xuống thì lưu bố cục; một lần kéo bị huỷ đặt mục về chỗ cũ.

## Trợ năng

Một mục được đọc bằng `label`; khi đang sửa, kèm vị trí và kích thước: `"Weather, column 3, row 1, 1 by 1"`. Mỗi bước sửa được thông báo: `"Weather picked up, column 3, row 1, 1 by 1. Arrows move it, OK resizes it, Back puts it back."`, mỗi vị trí mới, `"Weather dropped, column 4, row 1, 1 by 2"` và `"Weather put back"`.

## Adapter

Được dựng từ `Focusable` và các box: nó chạy dưới mọi adapter.

## Theme token

Không có. [Grid Layout](/components/grid-layout) có style đọc theme.
