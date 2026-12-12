---
title: Grid Layout
description: Một dashboard gồm các ô trên lưới, di chuyển bằng phím mũi tên và sắp xếp lại bằng remote hoặc con trỏ.
group: Component
order: 67
---

`GridLayout` xếp các ô trên một lưới gồm các cột bằng nhau và các hàng cao cố định: một màn hình chính, một dashboard widget, một màn hình xem nhiều trận thể thao. Các phím mũi tên đưa focus tới ô ở phía đó. Với editor tuỳ chọn, người dùng sắp xếp lại và đổi cỡ các ô: bằng remote (nhấc, di chuyển, đổi cỡ, thả) hoặc bằng cách kéo. Nó được dựng trên [Grid Layout](/base/grid-layout) của base.

## Import

```tsx
import { GridItem, GridLayout, type GridArea } from "@tvui-kit/component";
// Only for editing:
import { gridEditor } from "@tvui-kit/component/grid-layout/edit";
```

## Cách dùng

<tv-preview name="component/grid-layout/usage"></tv-preview>

```tsx
const home: GridArea[] = [
  { id: "now", col: 0, row: 0, colSpan: 2, rowSpan: 2 },
  { id: "weather", col: 2, row: 0 },
  { id: "clock", col: 3, row: 0 },
  { id: "news", col: 2, row: 1, colSpan: 2 },
  { id: "apps", col: 0, row: 2, colSpan: 4 },
];

<GridLayout cols={4} width={1200} rowHeight={170} defaultAreas={home} autofocus>
  <GridItem id="now" title="Now playing" onPress={() => open("now")}>
    <Image src={forest} width={500} height={240} radius={12} />
  </GridItem>
  <GridItem id="weather" title="Weather">
    <Line>21° and clear</Line>
  </GridItem>
  <GridItem id="clock" title="Clock">
    <Line>20:45</Line>
  </GridItem>
  <GridItem id="news" title="News">
    <Line muted>Three new episodes tonight</Line>
  </GridItem>
  <GridItem id="apps" title="Apps">
    <Line muted>Movies · Music · Photos · Settings</Line>
  </GridItem>
</GridLayout>;
```

Mỗi `GridItem` lấp vùng có `id` của nó: một thẻ `colors.surface` với `title`, và bất cứ thứ gì bạn đặt vào. Focus đi tới ô gần nhất ở phía phím mũi tên, nên Xuống từ Weather tới News và Xuống từ News tới Apps. Ở mép lưới, phím được chuyển cho trang.

### Chỉnh sửa

<tv-preview name="component/grid-layout/editing"></tv-preview>

```tsx
const [areas, setAreas] = createSignal(home);
const [edit, setEdit] = createSignal(true);

<List orientation="vertical" gap={32} width={1200} autofocus>
  <Box direction="row" gap={24} height={56}>
    <Button variant="secondary" onPress={() => setEdit((e) => !e)}>
      {edit() ? "Done" : "Edit layout"}
    </Button>
    <Button variant="ghost" onPress={() => setAreas(home)}>
      Reset
    </Button>
  </Box>
  <GridLayout
    cols={4}
    width={1200}
    rowHeight={160}
    areas={areas()}
    onAreasChange={setAreas}
    editor={gridEditor()}
    editing={edit()}
  >
    <Tiles />
  </GridLayout>
</List>;
```

`<Tiles />` thay cho năm ô ở trên. Khi `editing` bật, mỗi ô hiện một tay nắm ở góc:

1. **OK** nhấc ô đang focus lên: nó nổi lên, viền `colors.primary`, và một ô giữ chỗ cho thấy nơi nó sẽ rơi xuống. Các phím mũi tên di chuyển nó từng ô; ô cản đường đổi chỗ với nó hoặc dời xuống, các ô còn lại nổi lên.
2. **OK** lần nữa chuyển sang đổi cỡ (tay nắm chuyển màu `colors.primary`): Phải và Xuống làm nó lớn hơn, Trái và Lên làm nhỏ lại.
3. **OK** lần thứ ba thả nó, và `onAreasChange` lưu bố cục. **Back** đặt nó về chỗ cũ.

Shift cùng một phím mũi tên đổi cỡ ô đang focus ngay. Với con trỏ, kéo một ô để di chuyển, hoặc kéo tay nắm ở góc để đổi cỡ.

### Ô bị khoá và đặt tự do

<tv-preview name="component/grid-layout/locked"></tv-preview>

```tsx
const board: GridArea[] = [
  { id: "a", col: 0, row: 0, colSpan: 2, locked: true },
  { id: "b", col: 2, row: 0, colSpan: 2 },
  { id: "c", col: 0, row: 2, colSpan: 3 },
  { id: "d", col: 4, row: 1, colSpan: 2, minColSpan: 2, maxColSpan: 2 },
];

<GridLayout
  cols={6}
  width={1200}
  rowHeight={140}
  minRows={4}
  areas={areas()}
  onAreasChange={setAreas}
  editor={gridEditor({ compact: "none" })}
  editing
  autofocus
>
  <GridItem id="a" title="Pinned">
    <Line muted>Locked: stays put</Line>
  </GridItem>
  <GridItem id="b" title="Free" />
  <GridItem id="c" title="Free, wide" />
  <GridItem id="d" title="Two wide">
    <Line muted>Always 2 columns</Line>
  </GridItem>
</GridLayout>;
```

`compact: "none"` để các ô ở nguyên chỗ được thả, kể cả khoảng trống (mặc định `"vertical"` cho chúng nổi lên, `"horizontal"` sang trái). Một vùng `locked` không bị nhấc lên cũng không bị đẩy đi, và không gì được thả đè lên nó. `minColSpan`, `maxColSpan`, `minRowSpan` và `maxRowSpan` giới hạn việc đổi cỡ. `minRows` giữ lưới cao bấy nhiêu hàng. Các tuỳ chọn khác của `gridEditor` có ở [trang base](/base/grid-layout).

## Props

### GridLayout

Mọi prop của [GridLayout](/base/grid-layout#gridlayout) base trừ `placeholder` (`areas`, `defaultAreas`, `onAreasChange`, `cols`, `width`, `rowHeight`, `minRows`, `motion`, `editor`, `editing`, `autofocus`), cộng thêm:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `gap` | `number` | `spacing.md` | Khoảng cách giữa các cột và các hàng. |

### GridItem

Mọi prop của [GridItem](/base/grid-layout#griditem) base (`id`, `onPress`, `label`, `disabled`…), cộng thêm:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `title` | `string` | | Tiêu đề ở trên cùng. Cũng được đọc, trừ khi đặt `label`. |
| `children` | `Element` | | Nội dung của ô, dưới tiêu đề. |

## Trạng thái

| Trạng thái | Giao diện |
| --- | --- |
| Có focus | Viền `colors.ring`. |
| Đang sửa | Một tay nắm ở góc dưới bên phải (trừ ô bị khoá). |
| Đang nhấc, đang kéo | Viền `colors.primary`, lớn hơn một chút; một ô giữ chỗ `colors.primary` trong mờ nơi nó sẽ rơi xuống. |
| Đang đổi cỡ | Tay nắm chuyển màu `colors.primary`. |
| Bị tắt | Mờ đi. |

## Focus và phím remote

| Phím | Hành động |
| --- | --- |
| Phím mũi tên | Đưa focus tới ô gần nhất ở phía đó; ở mép, ra khỏi lưới. |
| OK (Enter) | Bấm ô. Khi đang sửa: nhấc lên, chuyển sang đổi cỡ, thả xuống. |
| Phím mũi tên, khi đang nhấc | Di chuyển ô một bước, hoặc đổi cỡ nó. |
| Shift + phím mũi tên, khi đang sửa | Đổi cỡ ô đang focus ngay. |
| Back, Escape, khi đang nhấc | Đặt ô về chỗ cũ. |

## Chuột và con trỏ

Di chuột lên đánh dấu một ô và click thì chuyển focus tới nó và bấm nó. Khi đang sửa, kéo một ô để di chuyển và kéo tay nắm ở góc để đổi cỡ; các ô khác nhường chỗ khi nó di chuyển.

## Trợ năng

Một ô được đọc bằng tiêu đề; khi đang sửa, kèm vị trí và kích thước: `"Weather, column 3, row 1, 1 by 1"`. Việc nhấc lên, mỗi lần di chuyển, thả xuống và đặt về chỗ cũ đều được thông báo.

## Adapter

Được dựng từ các phần của base: nó chạy dưới mọi adapter. Một [Image](/components/image) trong ô cần extension image của adapter.

## Theme token

`colors.surface`, `surfaceForeground`, `ring`, `primary`, `mutedForeground`; `typography.fontFamily`, `md`; `spacing.sm`, `md`; `radius.lg`; `focus.ringWidth`; `motion.duration`, `motion.easing`.
