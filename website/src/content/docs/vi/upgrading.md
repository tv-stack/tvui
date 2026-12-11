---
title: Nâng cấp
description: Chuyển một ứng dụng từ tvui-kit trên @solidtv/solid sang tvui-kit với adapter.
group: Guide
order: 3
---

Các phiên bản tvui-kit trước đây được xây dựng trực tiếp trên @solidtv/solid. Giờ đây kit vẽ thông qua một [adapter](/docs/adapters). Ứng dụng đang dùng @solidtv/solid vẫn chạy tiếp với `@tvui-kit/adapter-solidtv` sau các thay đổi dưới đây.

## Cài adapter

```sh
pnpm add @tvui-kit/adapter-solidtv @solidtv/renderer
```

## Render qua adapter

Import `createRenderer` từ adapter thay vì từ @solidtv/solid. Hàm này nhận cùng tham số và trả về cùng kết quả:

```diff
- import { createRenderer } from "@solidtv/solid";
+ import { createRenderer } from "@tvui-kit/adapter-solidtv";
```

Nếu bạn giữ `createRenderer` của @solidtv/solid, hãy bọc ứng dụng trong `<HostProvider adapter={solidtv}>`; xem [Bắt đầu](/docs/getting-started#thiết-lập-adapter). Giữ nguyên `"jsxImportSource": "@solidtv/solid"` cho JSX của chính ứng dụng.

## Danh sách ảo

`VirtualRow` và `VirtualColumn` không còn được export lại. Hãy dùng `VirtualList` với một `orientation`, giống như `List`:

```diff
- <VirtualColumn each={items()} displaySize={5}>
+ <VirtualList orientation="vertical" each={items()} displaySize={5}>
```

Xem [List](/base/list).

## Callback của List

Callback dùng chung là `onSelectedChange`, nhận vào chỉ số mới. `onSelectedChanged` của @solidtv/solid vẫn chạy với adapter này, nhưng chỉ `onSelectedChange` chạy được trên mọi adapter:

```diff
- <List onSelectedChanged={(index) => setCurrent(index)}>
+ <List onSelectedChange={(index) => setCurrent(index)}>
```

## Easing

`motion.easing` trong theme token, và `easing` trong một transition, trước đây là bất kỳ chuỗi nào renderer hiểu được. Giờ chúng là một `Easing`: một đường cong có tên (`linear`, `ease`, `ease-in`, `ease-out`, `ease-in-out`) hoặc một cubic-bezier gồm bốn số:

```diff
- motion: { duration: 150, easing: "cubic-bezier(0.2, 0, 0, 1)" },
+ motion: { duration: 150, easing: [0.2, 0, 0, 1] },
```

Xem [Theme](/base/theme#easing).

## Tên style

Style của kit (các object `look` của theme, prop `style` của component) dùng các tên dùng chung. Tên của @solidtv/solid vẫn chạy với adapter này, nhưng chỉ các tên dùng chung mới chạy được trên mọi adapter:

| @solidtv/solid | Dùng chung |
| --- | --- |
| `display: "flex"`, `flexDirection` | `direction: "row"` hoặc `"column"` |
| `justifyContent` | `justify` (`start`, `center`, `end`, `space-between`) |
| `alignItems` | `align` (`start`, `center`, `end`) |
| `flexGrow` | `grow` |
| `borderRadius` | `radius` |
| `clipping` | `clip` |

Với bố cục của riêng bạn, hãy dùng [`Box` và `Text`](/base/host) thay cho `<view>` và `<text>`.

## Ref và node props

`ref` vẫn trả về `ElementNode` của @solidtv/solid. Mọi node prop khác của @solidtv/solid vẫn được chấp nhận trên component của kit thông qua adapter, nhưng chúng [không dùng chung được](/docs/adapters#props-riêng-của-thư-viện).

## Pointer

`usePointer` giữ nguyên các tùy chọn. Hàm này giờ nằm trong `@tvui-kit/base` và gọi tới adapter, nên cần có adapter; xem [Pointer](/base/pointer).
