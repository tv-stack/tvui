---
title: Giới thiệu
description: tvui-kit là gì và hai package của nó kết hợp với nhau ra sao.
group: Guide
order: 0
---

tvui-kit là thư viện component giao diện cho ứng dụng TV, viết bằng Solid 2. Mọi component đều được thiết kế để điều khiển bằng remote: focus di chuyển bằng D-pad và Enter để kích hoạt. Các component không phụ thuộc vào một thư viện giao diện TV cụ thể nào: chúng được dựng từ một vài host component do một **adapter** vẽ ra. `@tvui-kit/adapter-solidtv` chạy chúng trên [@solidtv/solid](https://www.npmjs.com/package/@solidtv/solid) và @solidtv/renderer; xem [Adapter](/docs/adapters).

## Các package

| Package | Cung cấp cho bạn |
| --- | --- |
| `@tvui-kit/component` | Hệ thống giao diện hoàn chỉnh, đã có style. |
| `@tvui-kit/base` | Hành vi, trạng thái và hạ tầng chưa có style cho các ứng dụng tự xây design system riêng, cùng các host component và hợp đồng adapter. |
| `@tvui-kit/core` | Kiểu theme token, hàm easing và màu, logic toggle và danh sách, nhãn trợ năng. TypeScript thuần, không có dependency. |
| `@tvui-kit/adapter-solidtv` | Vẽ mọi thứ bằng @solidtv/solid và @solidtv/renderer. |

`@tvui-kit/component` phụ thuộc vào `@tvui-kit/base`, và `@tvui-kit/base` phụ thuộc vào `@tvui-kit/core`. Không package nào trong số đó phụ thuộc vào một thư viện giao diện TV: chỉ adapter mới phụ thuộc.

## Các component

| `@tvui-kit/base` | `@tvui-kit/component` |
| --- | --- |
| [Host component](/base/host): `Box`, `Text`, `Focusable` | export lại |
| [Theme](/base/theme): kiểu token, `ThemeProvider`, `useTheme` | [Theme](/components/theme): `darkTheme`, `lightTheme` |
| [Button](/base/button): nhận focus, nhấn Enter để bấm | [Button](/components/button): các variant và size |
| [Toggle](/base/toggle): trạng thái bật/tắt, `createToggle` | [Switch](/components/switch) và [Checkbox](/components/checkbox) |
| [List](/base/list): điều hướng danh sách, `VirtualList` | [List](/components/list): khoảng cách theo theme |
| [Pointer](/base/pointer): `usePointer` | export lại |
