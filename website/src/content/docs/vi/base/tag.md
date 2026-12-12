---
title: Tag
description: Nhãn ngắn không style cho nội dung, hoặc một chip người dùng chọn, bấm hay xoá.
group: Base
order: 44
---

`Tag` là một nhãn ngắn: thể loại, `4K`, `Live` trên một poster. Nó là một box bình thường cho tới khi nó làm gì đó; khi ấy nó nhận focus như một control. Với [các prop toggle](/base/toggle) nó là một chip lọc được chọn hay không (trạng thái `$pressed`); với `onPress`, một tag mở thể loại của nó; với `onRemove`, một chip người dùng xoá được, như một người nhận đã chọn.

## Import

```tsx
import { Tag } from "@tvui-kit/base";
```

## Cách dùng

<tv-preview name="base/tag/usage"></tv-preview>

```tsx
const chip = {
  height: 56,
  padding: [0, 24],
  radius: 28,
  color: "#262626ff",
  direction: "row",
  align: "center",
  border: { width: 0, color: "#3b82f6ff" },
  $pressed: { color: "#fafafaff" },
  $focus: { border: { width: 4, color: "#3b82f6ff" } },
} as const;

const [on, setOn] = createSignal<string[]>([]);

<Box direction="column" gap={32}>
  <Box direction="row" gap={16}>
    <Tag style={{ ...chip, radius: 8 }}>
      <Text>4K</Text>
    </Tag>
    <Tag style={{ ...chip, radius: 8, color: "#dc2626ff" }}>
      <Text>Live</Text>
    </Tag>
  </Box>
  <List autofocus gap={16}>
    <For each={["Drama", "Comedy", "Kids"]}>
      {(g) => (
        <Tag
          label={g}
          style={chip}
          pressed={on().includes(g)}
          onPressedChange={(p) =>
            setOn((l) => (p ? [...l, g] : l.filter((x) => x !== g)))
          }
        >
          <Text color={on().includes(g) ? "#171717ff" : "#fafafaff"}>{g}</Text>
        </Tag>
      )}
    </For>
  </List>
</Box>;
```

Hai tag đầu chỉ là nhãn; ba tag trong list là bộ lọc.

### Xoá được

<tv-preview name="base/tag/removable"></tv-preview>

```tsx
const [names, setNames] = createSignal(["Ada", "Grace", "Alan"]);

<List autofocus gap={16}>
  <For each={names()}>
    {(n) => (
      <Tag
        label={n}
        style={chip}
        onRemove={() => setNames((l) => l.filter((x) => x !== n))}
      >
        <Text>{`${n}  ×`}</Text>
      </Tag>
    )}
  </For>
</List>;
```

Khi tag bị xoá đang có focus, [List](/base/list) chuyển focus sang tag bên cạnh.

## Props

Mọi prop của [Focusable](/base/host#focusable) trừ `children` và `onPress`, cùng với:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `children` | `Element` | | Nội dung: chữ, một icon. |
| `pressed` | `boolean` | | Được chọn, controlled. |
| `defaultPressed` | `boolean` | `false` | Được chọn lúc đầu, uncontrolled. |
| `onPressedChange` | `(pressed: boolean) => void` | | Được gọi khi người dùng chọn hoặc bỏ chọn. |
| `onPress` | `() => void` | | Được gọi khi bấm OK hoặc click. |
| `onRemove` | `() => void` | | Được gọi để xoá nó. |
| `interactive` | `boolean` | khi nó làm gì đó | Biến nó thành control nhận focus. Chỉ đọc một lần. |
| `label` | `string` | | Thứ trình đọc màn hình đọc. |

## Trạng thái

| Trạng thái | Khi nào |
| --- | --- |
| `$focus` | Nó có focus (chỉ khi là control). |
| `$pressed` | Nó được chọn. |
| `$disabled` | Đặt `disabled`: nó giữ chỗ trong thứ tự focus nhưng không làm gì. |

## Focus và phím remote

| Phím | Hành động |
| --- | --- |
| Mũi tên | Chuyển focus tới control kế tiếp. |
| OK (Enter) | Chọn hoặc bỏ chọn bộ lọc; gọi `onPress`; xoá tag chỉ có `onRemove`. |
| Delete, Backspace | Gọi `onRemove`. |

## Chuột và con trỏ

Click làm điều OK làm. Hover chuyển focus tới nó với adapter báo được hover.

## Trợ năng

Tag là control được đọc theo `label` cùng trạng thái: `"Drama, selected"`, `"Drama, not selected"`; tag xoá được là `"Ada, removable"`. Tag không phải control thì không được đọc: hãy đưa nó vào label của thứ nó đánh dấu.

## Adapter

Được dựng từ `Focusable` và box: chạy trên mọi adapter.

## Theme token

Không có. [Tag](/components/tag) có style đọc theme.
