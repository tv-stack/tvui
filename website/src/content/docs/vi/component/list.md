---
title: List
description: Danh sách có style với khoảng cách theo theme.
group: Component
order: 24
---

`List` có style là [List](/base/list) của base với khoảng cách `spacing.md` của theme giữa các mục, để các hàng và cột component có style thẳng hàng với phần còn lại của giao diện. Mọi thứ khác, kể cả điều hướng focus và cuộn, là của List base. `VirtualList` là [VirtualList](/base/list) của base với cùng khoảng cách theo theme.

## Import

```tsx
import { List, VirtualList } from "@tvui-kit/component";
```

## Cách dùng

<tv-preview name="component/list/usage"></tv-preview>

```tsx
<List autofocus>
  <Button>Play</Button>
  <Button variant="secondary">Add to list</Button>
  <Button variant="ghost">Trailer</Button>
</List>;
```

Một cột cài đặt với khoảng cách tùy chỉnh:

<tv-preview name="component/list/settings"></tv-preview>

```tsx
<List orientation="vertical" gap={8} wrap>
  <Switch label="Autoplay" />
  <Switch label="Subtitles" />
</List>;
```

## Props

Cùng các props như [List của base](/base/list) (`orientation`, `selected`, `scroll`, `wrap`, `onSelectedChange` và mọi prop của Box); `VirtualList` nhận các props của VirtualList base (`each`, `displaySize`, v.v.). Điểm khác duy nhất:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `gap` | `number` | `spacing.md` (24) | Khoảng cách giữa các mục. `gap` được truyền rõ ràng sẽ thắng. |

## Focus và phím remote

- **Ngang** (mặc định): Left và Right di chuyển focus. **Dọc:** Up và Down.
- Các mục bị vô hiệu hóa sẽ bị bỏ qua.
- Phím mà danh sách không dùng được sẽ được chuyển lên phần tử cha, nên một List dọc chứa các List ngang cho cách điều hướng giống như lưới.
- Khi cuộn tới cuối, danh sách chừa sau mục cuối đúng khoảng nó chừa trước mục đầu: xem [Chỗ cuộn dừng lại](/base/list#chỗ-cuộn-dừng-lại).

## Chuột và con trỏ

Giống như [List của base](/base/list#chuột-và-con-trỏ), khi [`usePointer`](/base/pointer) đang chạy:

- **Rê chuột** đánh dấu mục dưới con trỏ; focus và mục được chọn giữ nguyên. Click chuyển focus tới mục và chọn nó, và các phím mũi tên đi tiếp từ đó.
- **Click** bấm mục đó.
- **Con lăn** di chuyển danh sách đang có focus từng bước như các phím mũi tên: lăn xuống và lăn lên là Down và Up; lăn ngang hoặc vuốt trên trackpad là Right và Left. Một danh sách có [Scroll Bar](/components/scroll-bar) thì cuộn theo từng điểm ảnh dưới con lăn.
- Các mục **bị vô hiệu hóa** bỏ qua hover và click, và con lăn đi qua chúng.
- **Tắt con trỏ:** con trỏ tắt cho tới khi ứng dụng gọi [`usePointer`](/base/pointer); `usePointer({ enabled: false })` hoặc một accessor `enabled` sẽ tắt nó trên toàn ứng dụng. Không có công tắc riêng cho từng component: chỉ component bị vô hiệu hóa mới nằm ngoài tầm với của con trỏ.

## Trợ năng

Danh sách không đọc gì; mỗi mục tự đọc chính nó khi nhận focus.

## Adapter

Chạy được trên mọi adapter; điều hướng và cuộn là của adapter, như với [List của base](/base/list#adapter).

## Theme token

`spacing.md`.
