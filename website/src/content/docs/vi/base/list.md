---
title: List
description: Điều hướng focus qua một hàng hoặc một cột các mục, kể cả danh sách ảo.
group: Base
order: 13
---

`List` di chuyển focus giữa các phần tử con của nó bằng remote: các phần tử con nằm trên một hàng theo `orientation`, và các phím mũi tên theo hướng đó di chuyển focus, kèm theo việc chọn, cuộn và quay vòng. Với danh sách dài hoặc vô tận, `VirtualList` chỉ render các mục ở gần mục đang chọn. Adapter cung cấp phần điều hướng: với `@tvui-kit/adapter-solidtv`, `List` là `Row` hoặc `Column` của @solidtv/solid, và `VirtualList` là `VirtualRow` hoặc `VirtualColumn` của nó.

## Import

```tsx
import { List, VirtualList } from "@tvui-kit/base";
```

## Cách dùng

<tv-preview name="base/list/usage"></tv-preview>

```tsx
<List gap={24} scroll="auto" autofocus>
  <Button label="Home" width={200} height={64} />
  <Button label="Movies" width={200} height={64} />
  <Button label="Series" width={200} height={64} />
</List>

<List orientation="vertical" selected={1} wrap>
  <Button label="Profile" width={400} height={64} />
  <Button label="Settings" width={400} height={64} />
</List>
```

Một danh sách ảo trên một kho nội dung lớn:

<tv-preview name="base/list/virtual"></tv-preview>

```tsx
<VirtualList
  each={movies()}
  displaySize={6}
  bufferSize={2}
  gap={24}
  onEndReached={loadMore}
>
  {(movie) => <Button label={movie().title} width={240} height={360} />}
</VirtualList>;
```

## Props

`List` nhận mọi prop của [Box](/base/host#box) trừ `direction`, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | `horizontal`: Left và Right di chuyển focus; `vertical`: Up và Down. Chỉ được đọc một lần khi tạo danh sách. |
| `selected` | `number` | `0` | Chỉ số của phần tử con được chọn đầu tiên. |
| `scroll` | `"auto" \| "edge" \| "always" \| "none"` | `"auto"` | Khi nào danh sách dịch các mục để giữ mục đang chọn trên màn hình. |
| `wrap` | `boolean` | | Đi quá mục cuối sẽ quay về mục đầu. |
| `autofocus` | `boolean` | | Nhận focus (cho phần tử con đang được chọn) khi được mount. |
| `onSelectedChange` | `(index: number) => void` | | Được gọi với chỉ số của phần tử con nhận focus. Hàm chạy bên ngoài mọi reactive owner, nên có thể set signal. |
| `gap` | `number` | theo adapter | Khoảng cách giữa các mục. Mặc định của @solidtv/solid là 30. |

`VirtualList` nhận cùng các props đó, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `each` | `readonly T[]` | bắt buộc | Các mục. |
| `displaySize` | `number` | bắt buộc | Số mục hiển thị cùng lúc trên màn hình. |
| `bufferSize` | `number` | | Số mục được giữ mount thêm ở mỗi bên. |
| `scrollIndex` | `number` | | Với `scroll="auto"`, vị trí mà mục đang chọn được giữ ở đó khi danh sách cuộn. |
| `onEndReached` | `() => void` | | Được gọi khi mục đang chọn tới gần cuối, để tải thêm. |
| `onEndReachedThreshold` | `number` | | Gần đến mức nào, tính bằng số mục. |
| `children` | `(item: () => T, index: () => number) => Element` | bắt buộc | Render một mục. |

Với `@tvui-kit/adapter-solidtv`, các props còn lại của `Row` và `Column` trong @solidtv/solid được chuyển thẳng xuống (không dùng chung được): `scroll="center"`, `plinko`, `onSelectedChanged`, `onLeft` và các hàm xử lý phím khác.

## Focus và phím remote

- **Ngang:** Left và Right chuyển focus tới phần tử con trước và sau. **Dọc:** Up và Down.
- Các phần tử con bị vô hiệu hóa (ví dụ một [Button](/base/button) có `disabled`) sẽ bị bỏ qua.
- Phím mà danh sách không dùng được (Left ở mục đầu tiên khi không có `wrap`, hoặc Up trong danh sách ngang) sẽ được chuyển lên phần tử cha, nên các danh sách lồng nhau điều hướng một cách tự nhiên.
- Với `@tvui-kit/adapter-solidtv`, các hàm `onLeft`, `onRight`, `onUp` và `onDown` bạn truyền vào chạy trước phần điều hướng của danh sách; trả về `true` từ một hàm trong số đó để danh sách không di chuyển.

## Chuột và con trỏ

Khi [`usePointer`](/base/pointer) đang chạy:

- **Rê chuột** lên một mục gán `$hover` cho nó và không làm gì khác: focus và mục `selected` của danh sách giữ nguyên, nên phím mũi tên tiếp theo đi tiếp từ focus.
- **Click** lên một mục chuyển focus tới nó và biến nó thành mục `selected` của danh sách, nên `onSelectedChange` và việc cuộn đi theo nó giống như đi theo remote.
- **Click** bấm vào mục dưới con trỏ (một [Button](/base/button) sẽ gọi `onPress`).
- **Con lăn** di chuyển danh sách đang có focus từng bước như các phím mũi tên: lăn xuống và lăn lên là Down và Up, lăn ngang hoặc vuốt trên trackpad là Right và Left. Lăn dọc trên một danh sách ngang sẽ di chuyển danh sách bao quanh nó, giống như Up và Down. `VirtualList` di chuyển và tải thêm mục theo cùng cách. Một danh sách có [Scroll Bar](/base/scroll-bar) thì cuộn theo từng điểm ảnh dưới con lăn.
- Các mục **bị vô hiệu hóa** bỏ qua việc rê chuột và click, và con lăn đi qua chúng giống như các phím.
- **Tắt con trỏ:** con trỏ tắt cho tới khi ứng dụng gọi [`usePointer`](/base/pointer); `usePointer({ enabled: false })` hoặc một accessor `enabled` sẽ tắt nó trên toàn ứng dụng. Không có công tắc riêng cho từng component: chỉ component bị vô hiệu hóa mới nằm ngoài tầm với của con trỏ.

## Trợ năng

Bản thân danh sách không đọc gì; mỗi phần tử con tự đọc nhãn của nó khi nhận focus.

## Adapter

Chạy được trên mọi adapter. Adapter đảm nhận việc điều hướng và cuộn: với `@tvui-kit/adapter-solidtv`, đó là `Row`, `Column`, `VirtualRow` và `VirtualColumn` của @solidtv/solid. Adapter kiểm thử mount mọi mục của một `VirtualList` (nó không có màn hình nào cần lấp đầy).

## Theme token

Không có. [List](/components/list) có style lấy khoảng cách từ theme.
