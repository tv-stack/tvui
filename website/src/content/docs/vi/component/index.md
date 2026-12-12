---
title: Components
description: Hệ thống giao diện hoàn chỉnh, đã có style cho ứng dụng TV, xây dựng trên Base.
group: Component
order: 0
---

`@tvui-kit/component` là bộ kit có style: mọi control đều có giao diện TV hoàn chỉnh, lấy từ màu sắc, thang cỡ chữ, khoảng cách, vòng focus và chuyển động của theme. Package này đi kèm một theme tối và một theme sáng, và được xây dựng trên [Base](/base), package được cài cùng với nó. Giống như Base, nó vẽ qua một [adapter](/docs/adapters), nên cùng các component đó chạy được trên mọi thư viện giao diện TV có adapter. Hãy dùng nó để có ngay các component dùng được; còn nếu muốn tự xây giao diện của riêng mình, hãy chỉ dùng Base.

## Cài đặt

```sh
pnpm add @tvui-kit/component @tvui-kit/adapter-solidtv @solidtv/solid@^2.0.0-1 @solidtv/renderer solid-js
```

Sau đó thiết lập adapter ở gốc ứng dụng; xem [Bắt đầu](/docs/getting-started).
