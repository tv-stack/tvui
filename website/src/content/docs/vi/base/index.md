---
title: Base
description: Hành vi, trạng thái và hạ tầng chưa có style cho các ứng dụng tự xây design system riêng.
group: Base
order: 0
---

`@tvui-kit/base` là nền móng của tvui-kit: hành vi của từng control mà không kèm giao diện nào. Package này cho bạn khả năng xử lý focus và phím remote, trạng thái được bấm, thông báo trợ năng, điều hướng danh sách cùng danh sách ảo, nhập liệu bằng con trỏ và các kiểu theme token. Nó vẽ qua các [host component](/base/host) (`Box`, `Text`, `Focusable`), được một [adapter](/docs/adapters) render bằng một thư viện giao diện TV, chẳng hạn `@tvui-kit/adapter-solidtv` cho [@solidtv/solid](https://www.npmjs.com/package/@solidtv/solid). Hãy dùng nó khi ứng dụng của bạn tự làm chủ design system; nếu cần component có sẵn style, hãy dùng [Components](/components).

## Cài đặt

```sh
pnpm add @tvui-kit/base @tvui-kit/adapter-solidtv @solidtv/solid@^2.0.0-1 @solidtv/renderer solid-js
```

Sau đó thiết lập adapter ở gốc ứng dụng; xem [Bắt đầu](/docs/getting-started).
