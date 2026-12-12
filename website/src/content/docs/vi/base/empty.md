---
title: Empty
description: Một trạng thái trống chưa có style, cho biết vì sao không có gì để hiển thị và bước tiếp theo.
group: Base
order: 21
---

`Empty` là một trạng thái trống chưa có style: vì sao không có gì để hiển thị (không có kết quả, danh sách trống, lần đầu ghé thăm) và nên làm gì tiếp. Các phần của nó nằm trong một cột theo thứ tự cố định (media, tiêu đề, mô tả, action, rồi những thứ khác), được căn giữa trừ khi bạn đặt `align`. Bản thân nó không nhận focus; các action của nó nằm trong một danh sách focus, để remote di chuyển giữa chúng.

## Import

```tsx
import { Empty } from "@tvui-kit/base";
```

## Cách dùng

Truyền mỗi phần dưới dạng một phần tử. `autofocus` focus action đầu tiên khi trạng thái trống xuất hiện:

<tv-preview name="base/empty/usage"></tv-preview>

```tsx
<Empty
  autofocus
  gap={20}
  media={<Box width={96} height={96} radius={48} color="#262626ff" />}
  title={<Text fontSize={40}>No results</Text>}
  description={
    <Text fontSize={28} color="#a3a3a3ff">
      Try another word, or browse the categories.
    </Text>
  }
  actions={
    <>
      <Button label="Search again" onPress={retry} style={look}>
        …
      </Button>
      <Button label="Browse" onPress={browse} style={look}>
        …
      </Button>
    </>
  }
/>;
```

### Căn đầu dòng, action xếp dọc

`align="start"` xếp các phần thẳng hàng bên trái, cho một panel cạnh menu. `actionsOrientation="vertical"` xếp chồng các action, và Lên, Xuống di chuyển giữa chúng:

<tv-preview name="base/empty/vertical"></tv-preview>

```tsx
<Empty
  autofocus
  align="start"
  gap={20}
  title={<Text fontSize={40}>Your list is empty</Text>}
  description={
    <Text fontSize={28}>Add shows and films to watch them later.</Text>
  }
  actionsOrientation="vertical"
  actions={
    <>
      <Button label="Browse films" style={look}>
        …
      </Button>
      <Button label="Browse shows" style={look}>
        …
      </Button>
    </>
  }
/>;
```

### Được đọc khi xuất hiện

Khi trạng thái trống thay cho nội dung người dùng đang chờ (một lần tìm kiếm không có kết quả), `speak` đọc `label` khi nó xuất hiện:

```tsx
<Empty
  speak
  label="No results. Try another word."
  title={<Text fontSize={40}>No results</Text>}
/>;
```

## Props

Mọi prop của [`Box`](/base/host#box) trừ `children`, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `media` | `Element` | | Một icon, một hình ảnh hoặc một avatar, đứng đầu. |
| `title` | `Element` | | Thứ đang thiếu. |
| `description` | `Element` | | Vì sao, và nên làm gì tiếp. |
| `actions` | `Element` | | Các nút cho bước tiếp theo, trong một danh sách focus. |
| `actionsOrientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Hướng của hàng action. Đọc một lần. |
| `actionsGap` | `number` | `16` | Khoảng cách giữa các action. |
| `autofocus` | `boolean` | `false` | Focus action đầu tiên khi nó xuất hiện. |
| `children` | `Element` | | Mọi thứ sau các action: một ô nhập, một dòng trợ giúp. |
| `label` | `string` | | Thứ `speak` đọc. |
| `speak` | `boolean` | `false` | Đọc `label` khi nó xuất hiện. |

Cột mặc định là `direction="column"` và `align="center"`; cả hai đều có thể ghi đè.

## Trạng thái

Trạng thái trống không có trạng thái riêng; các action của nó có trạng thái của chúng.

## Focus và phím remote

- Trạng thái trống không nhận focus. Các action của nó là một [List](/base/list): Trái và Phải (Lên và Xuống khi xếp dọc) di chuyển giữa chúng, OK bấm một action.
- Dùng `autofocus` khi trạng thái trống chiếm cả màn hình; bỏ đi khi nó nằm cạnh một menu đang giữ focus.
- Khi không có action, không gì trên nó nhận focus: giữ focus ở control đã dẫn tới đây (ô tìm kiếm, menu).

## Chuột và con trỏ

Với [`usePointer`](/base/pointer), các action của nó hoạt động như mọi Button: hover sẽ đánh dấu, click hoặc chạm sẽ chuyển focus và bấm. Phần còn lại bỏ qua con trỏ.

## Trợ năng

- Nói rõ thứ gì đang thiếu và nên làm gì, bằng lời đơn giản: "No results" và "Try another word".
- Dùng `speak` khi trạng thái trống thay cho nội dung người dùng đang chờ, để người dùng trình đọc màn hình biết việc tìm kiếm đã xong.
- Đặt tên action theo việc nó làm (`"Browse"`), không phải `"OK"`.

## Adapter

Hoạt động trên mọi adapter: các box, một list và announcer.

## Theme token

Không có: truyền giao diện qua props. [Empty có style](/components/empty) dùng theme.
