---
title: Pagination
description: Các nút trang không style kèm Trước và Sau, và trạng thái trang để tự dựng của riêng bạn.
group: Base
order: 33
---

`Pagination` là một bộ nút trang không style: Trước, các trang quanh trang hiện tại với khoảng trống (`…`) cho các trang bị ẩn, và Sau. Nó dùng cho kết quả tìm kiếm, một danh mục hay một danh sách dài chia thành trang, và cho các chấm dưới một carousel. Phím mũi tên di chuyển giữa các nút, OK hoặc click đi tới một trang, và Page Up, Page Down (phím Channel của remote) lật trang từ bất kỳ nút nào. Sau khi đổi trang, focus ở lại trang người dùng vừa chọn, dù các nút quanh nó được đánh số lại. Bạn tự cho nó giao diện; [Pagination](/components/pagination) trong `@tvui-kit/component` là cùng control đó với giao diện của theme.

`createPagination` chỉ là trạng thái trang. Việc chọn trang nào để hiện (`paginationItems`), các phím (`paginationKey`) và câu đọc lên (`pageLabel`) là hàm thuần trong `@tvui-kit/core`.

## Import

```tsx
import {
  Pagination,
  createPagination,
  type PaginationButtonState,
  type PaginationControl,
  type PaginationProps,
} from "@tvui-kit/base";
```

## Cách dùng

Các ví dụ cho các nút một giao diện chung: trang hiện tại được tô nền (`$pressed`), nút đang focus có viền.

<tv-preview name="base/pagination/usage"></tv-preview>

```tsx
const button = {
  direction: "row",
  align: "center",
  height: 64,
  padding: [0, 22],
  radius: 12,
  color: "#00000000",
  border: { width: 0, color: "#3b82f6ff" },
  $pressed: { color: "#3b82f6ff" },
  $focus: { border: { width: 4, color: "#3b82f6ff" } },
  $disabled: { alpha: 0.4 },
} satisfies BoxStyleSheet;

<Pagination
  autofocus
  total={20}
  gap={8}
  buttonStyle={button}
  textColor="#fafafaff"
/>;
```

Một nút không có chiều rộng sẽ vừa với chữ của nó: cho `buttonStyle` một `direction` dạng hàng và để `justify` ở đầu, hoặc cho nó một `width` (hàm style nhận `page` của nút, để tính kích thước).

Số nút không bao giờ đổi khi trang đổi (một trang ở mỗi đầu, trang hiện tại với một trang hai bên, và các khoảng trống), nên hàng nút không bị nhảy. `siblings` và `boundaries` hiện nhiều trang hơn.

### Dạng controlled

<tv-preview name="base/pagination/controlled"></tv-preview>

```tsx
const [page, setPage] = createSignal(5);

<List orientation="vertical" gap={32}>
  <Pagination
    autofocus
    total={50}
    page={page()}
    onPageChange={setPage}
    siblings={2}
    buttonStyle={button}
  />
  <Text fontSize={30}>
    {`Results ${(page() - 1) * 24 + 1} to ${page() * 24}`}
  </Text>
</List>;
```

### Gọn, có Đầu và Cuối

`pages={false}` chỉ giữ các nút điều khiển và một dòng trạng thái giữa chúng (`renderStatus`, mặc định `"3 / 12"`), cho chỗ hẹp. `firstLast` thêm Đầu và Cuối.

<tv-preview name="base/pagination/compact"></tv-preview>

```tsx
<Pagination
  autofocus
  total={12}
  defaultPage={3}
  pages={false}
  firstLast
  buttonStyle={button}
/>;
```

Các nút điều khiển hiện từ của chúng (`"Previous page"`…) trừ khi `renderControl` vẽ chúng.

### Chấm

Khi mọi trang đều hiện (`siblings` ít nhất bằng `total`), không có nút điều khiển và `renderPage` vẽ một chấm, nó là vị trí của một carousel. Hãy giữ `total` nhỏ.

<tv-preview name="base/pagination/dots"></tv-preview>

```tsx
<Pagination
  autofocus
  total={5}
  siblings={5}
  previousNext={false}
  gap={4}
  buttonStyle={{ ...look, width: 48, height: 48 }}
  renderPage={(_, s) => (
    <Box
      width={s().current ? 28 : 14}
      height={14}
      radius={7}
      color={s().current ? "#fafafaff" : "#737373ff"}
    />
  )}
/>;
```

### Control của riêng bạn trên `createPagination`

```tsx
const pages = createPagination({ total: 10, defaultPage: 1 });

pages.page(); // 1
pages.go(4); // clamped to 1–10, calls onPageChange
paginationItems({ page: 4, total: 10 });
// [page 1, page 2, page 3, page 4, page 5, ellipsis, page 10]
```

## Props

Nhận mọi prop của [List](/base/list) trừ `children`, `selected`, `onSelectedChange` và `wrap`, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `total` | `number` | bắt buộc | Có bao nhiêu trang. |
| `page` | `number` | | Trang hiện tại dạng controlled, bắt đầu từ 1. |
| `defaultPage` | `number` | `1` | Trang ban đầu khi uncontrolled. |
| `onPageChange` | `(page: number) => void` | | Được gọi với trang cần hiện. |
| `siblings` | `number` | `1` | Số trang hiện ở mỗi bên trang hiện tại. |
| `boundaries` | `number` | `1` | Số trang luôn hiện ở mỗi đầu. |
| `pages` | `boolean` | `true` | `false`: chỉ có nút điều khiển và dòng trạng thái. |
| `previousNext` | `boolean` | `true` | Hiện Trước và Sau. |
| `firstLast` | `boolean` | `false` | Hiện Đầu và Cuối. |
| `disabled` | `boolean` | `false` | Mọi nút bỏ qua OK và con trỏ. |
| `buttonStyle` | `BoxStyleSheet \| (state: PaginationButtonState) => BoxStyleSheet` | một hàng vừa với chữ | Khung của từng nút; `$pressed` là trang hiện tại. |
| `buttonTransition` | `BoxProps["transition"]` | | Transition của từng nút. |
| `renderPage` | `(page, state) => Element` | con số | Nội dung một nút trang. |
| `renderControl` | `(control, state) => Element` | từ của nó | Nội dung một nút điều khiển. |
| `renderEllipsis` | `() => Element` | `"…"` | Một khoảng các trang bị ẩn. |
| `renderStatus` | `(page, total) => Element` | `"3 / 10"` | Với `pages={false}`, giữa các nút điều khiển. |
| `words` | `PaginationWords` | tiếng Anh | Từ của các nút điều khiển và các câu đọc lên. |
| `fontFamily`, `fontSize`, `textColor`, `currentTextColor` | | `fontSize` 30 | Chữ của nội dung mặc định. |

`PaginationButtonState`: `page` (0 cho nút điều khiển hoặc khoảng trống), `control` (`"first"`, `"previous"`, `"next"`, `"last"`), `current`, `focused`, `disabled`.

### `createPagination(props)`

Nhận `total`, `page`, `defaultPage` và `onPageChange`; trả về `page()` (luôn nằm trong 1 và `total`) và `go(page)`.

## Trạng thái

| Trạng thái | Khi nào |
| --- | --- |
| `$pressed` | Nút của trang hiện tại. |
| `$focus` | Nút đang focus. |
| `$disabled` | Trước và Đầu ở trang đầu, Sau và Cuối ở trang cuối, các khoảng trống, và mọi nút khi có `disabled`. |

## Focus và phím remote

| Phím | Tác dụng |
| --- | --- |
| **Trái** / **Phải** | Nút trước hoặc sau; khoảng trống và nút điều khiển bị vô hiệu hoá được bỏ qua. |
| **OK** / **Enter** | Đi tới trang, hoặc tới trang của nút điều khiển. |
| **Page Up** / **Channel Up** | Trang trước, từ bất kỳ nút nào. |
| **Page Down** / **Channel Down** | Trang sau, từ bất kỳ nút nào. |
| **Home** / **End** | Trang đầu hoặc trang cuối. |

Sau khi đổi trang, focus tới trang hiện tại mới; một nút điều khiển giữ focus trừ khi lần đổi trang vô hiệu hoá nó (Sau ở trang cuối), khi đó focus chuyển tới trang hiện tại.

Khi con trỏ đang được dùng với một adapter ẩn dáng focus (`focusVisible` với `@tvui-kit/adapter-solidtv`), trạng thái `focused` của mỗi control cũng không được vẽ. Focus vẫn ở nguyên chỗ, và phím kế tiếp vẽ lại nó (xem [Host components](/base/host#dáng-focus-khi-dùng-con-trỏ)).

## Chuột và con trỏ

Khi [`usePointer`](/base/pointer) đang chạy:

- **Hover** gán `$hover` cho một nút; focus vẫn ở chỗ cũ.
- **Click** đi tới trang, giống như OK.
- **Cuộn chuột** trên các nút di chuyển giữa chúng.
- **Bị vô hiệu hoá:** nút điều khiển bị vô hiệu hoá và khoảng trống bỏ qua hover và click.

## Cảm ứng

**Chạm** hoạt động như click.

## Trợ năng

Một nút trang đọc `"Page 3 of 10"`, và `"Page 3 of 10, current"` ở trang hiện tại. Các nút điều khiển đọc `"Previous page"`, `"Next page"`, `"First page"` và `"Last page"`. Truyền `words` (`previous`, `next`, `first`, `last`, `page(page, total)`, `current`, `more`) cho ngôn ngữ khác.

## Adapter

Chạy trên mọi adapter: nó chỉ được dựng từ các [host component](/base/host) (`List`, `Focusable`, `Text`) và `useFocus`.

## Theme token

Không có: giao diện đến từ các prop.
