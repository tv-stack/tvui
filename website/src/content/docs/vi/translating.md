---
title: Dịch tài liệu
description: Chuỗi giao diện và các trang của trang web nằm ở đâu, cách dịch chúng hoặc thêm một ngôn ngữ mới.
group: Guide
order: 4
---

Trang web có tiếng Anh và tiếng Việt. Tiếng Anh nằm ở các URL không có tiền tố (`/docs/getting-started`), còn mỗi ngôn ngữ khác nằm dưới tiền tố riêng của nó (`/vi/docs/getting-started`). Mỗi ngôn ngữ được build thành các trang tĩnh riêng, nên chúng chạy được mà không cần JavaScript và được các công cụ tìm kiếm lập chỉ mục.

## Mọi thứ nằm ở đâu

| Nội dung | Vị trí |
| --- | --- |
| Chuỗi giao diện (điều hướng, nút, tooltip, trang chủ, trang 404, chân trang) | `website/src/i18n/locales/<lang>.json`, được i18next đọc lúc build và trên trình duyệt. |
| Các trang tài liệu | `website/src/content/docs/<lang>/`, mỗi trang một file Markdown cho mỗi ngôn ngữ, cùng đường dẫn với trang tiếng Anh. |
| Danh sách ngôn ngữ | `LOCALES` trong `website/src/i18n/index.ts`, `i18n.locales` trong `website/astro.config.mjs` và `LOCALES` trong `website/scripts/check-links.mjs`. |
| Route | `website/src/pages/` cho tiếng Anh, `website/src/pages/<lang>/` cho mỗi ngôn ngữ khác. |

## Dịch một trang

Sao chép file tiếng Anh sang cùng đường dẫn trong thư mục ngôn ngữ của bạn (`en/base/button.md` thành `vi/base/button.md`) rồi dịch phần văn bản. Giữ nguyên `group`, `order` và `status` như bản tiếng Anh. Giữ nguyên tiếng Anh cho code, tên API, tên prop và tên package, và không dịch các ví dụ code.

Viết link giống như ở trang tiếng Anh (`/base/button`): trên trang đã dịch, link sẽ trỏ tới trang cùng ngôn ngữ. Link tới một tiêu đề dùng anchor của tiêu đề đó trên trang đã dịch, được tạo từ chính nội dung tiêu đề đã dịch.

Trang chưa có bản dịch sẽ được build từ văn bản tiếng Anh, kèm một thông báo ở đầu trang, nên không có gì bị hỏng khi một trang tiếng Anh được thêm vào trước.

## Các bước kiểm tra

Khi build, trang web chạy ba bước kiểm tra:

- `scripts/check-translations.mjs` **cảnh báo** với mỗi trang tiếng Anh chưa có bản dịch (trong lúc chờ, trang đó hiển thị bằng tiếng Anh) và **báo lỗi** khi một trang đã dịch không có trang tiếng Anh tương ứng, hoặc có `group`, `order` hay `status` khác. `pnpm --filter website check:translations` báo lỗi cả với các trang còn thiếu.
- `scripts/check-links.mjs` báo lỗi khi có link hoặc anchor bị hỏng, và khi một link dẫn ra ngoài các trang của ngôn ngữ đang xem.
- `scripts/format-docs.mjs --check` báo lỗi khi có ví dụ code chưa được format, ở bất kỳ ngôn ngữ nào.

## Thêm một ngôn ngữ

1. Thêm `website/src/i18n/locales/<lang>.json` với mọi key có trong `en.json`, và đăng ký nó trong `resources` và `LOCALES` ở `website/src/i18n/index.ts`.
2. Thêm ngôn ngữ vào `i18n.locales` trong `website/astro.config.mjs` và vào `LOCALES` trong `website/scripts/check-links.mjs`.
3. Sao chép `website/src/pages/vi/` thành `website/src/pages/<lang>/` và đổi ngôn ngữ trong hai file route.
4. Dịch các trang vào `website/src/content/docs/<lang>/`.

Bộ chuyển ngôn ngữ, các link `hreflang` và việc nhận diện ngôn ngữ của trình duyệt sẽ tự nhận ngôn ngữ mới từ `LOCALES`.
