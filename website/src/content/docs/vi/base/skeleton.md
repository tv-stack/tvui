---
title: Skeleton
description: Khung giữ chỗ khi tải chưa có style, nhấp nháy hoặc lấp lánh, và có thể giữ focus trong lúc nội dung tải.
group: Base
order: 18
---

`Skeleton` là một khung giữ chỗ khi tải chưa có style: một khối có hình dạng của nội dung sắp tới (một dòng chữ, một poster, một avatar), nhấp nháy hoặc lấp lánh cho tới khi nội dung thay thế nó. Nó giữ bố cục ổn định trong lúc dữ liệu tải. Trên TV nó còn có thể nhận focus, để remote di chuyển dọc một hàng khung giữ chỗ trước khi poster tới.

## Import

```tsx
import { Skeleton, type SkeletonAnimation } from "@tvui-kit/base";
```

## Cách dùng

Cho mỗi khung giữ chỗ kích thước và góc bo của thứ nó đại diện, cùng một màu nền:

<tv-preview name="base/skeleton/usage"></tv-preview>

```tsx
<Box direction="row" gap={40} align="center">
  <Skeleton width={120} height={120} radius={60} color="#262626ff" />
  <Box direction="column" gap={20}>
    <Skeleton width={520} height={32} radius={8} color="#262626ff" />
    <Skeleton width={380} height={32} radius={8} color="#262626ff" />
  </Box>
</Box>;
```

### Hiệu ứng

`pulse` (mặc định) làm độ trong suốt của khối giảm xuống một nửa rồi trở lại sau mỗi 2 giây. `shimmer` quét một dải sáng hơn (`highlight`) qua khối sau mỗi 1,6 giây. `none` giữ nó đứng yên. Mọi khung giữ chỗ trên màn hình chạy đồng bộ với nhau:

<tv-preview name="base/skeleton/animations"></tv-preview>

```tsx
<Skeleton
  animation="pulse"
  width={360}
  height={200}
  radius={12}
  color="#262626ff"
/>
<Skeleton
  animation="shimmer"
  highlight="#ffffff1a"
  width={360}
  height={200}
  radius={12}
  color="#262626ff"
/>
<Skeleton
  animation="none"
  width={360}
  height={200}
  radius={12}
  color="#262626ff"
/>
```

### Khung giữ chỗ nhận focus

Với `focusable`, một khung giữ chỗ nhận focus như một control và được đọc là `label` của nó (mặc định `"Loading"`). Trong một [List](/base/list), remote di chuyển dọc các khung giữ chỗ trong lúc hàng đang tải; khi poster tới, poster ở chỗ của khung đang được focus sẽ nhận lại focus. Bấm Reload để xem lại:

<tv-preview name="base/skeleton/rail"></tv-preview>

```tsx
const [focused, setFocused] = createSignal(-1);

<List gap={24}>
  <For each={titles}>
    {(title, i) => (
      <Show
        when={loaded()}
        fallback={
          <Skeleton
            focusable
            label={`Loading ${title}`}
            onFocusChange={(on) => on && setFocused(i())}
            width={200}
            height={300}
            style={{
              color: "#262626ff",
              radius: 12,
              border: { width: 0, color: "#3b82f6ff" },
              $focus: { border: { width: 4, color: "#3b82f6ff" } },
            }}
          />
        }
      >
        <Poster title={title} autofocus={focused() === i()} />
      </Show>
    )}
  </For>
</List>;
```

## Props

Nhận mọi prop của [`Focusable`](/base/host#focusable) (bao gồm mọi prop của `Box`), thêm:

| Prop | Kiểu | Mặc định | Mô tả |
| --- | --- | --- | --- |
| `animation` | `"pulse" \| "shimmer" \| "none"` | `"pulse"` | Cách cho thấy nội dung đang tải. Khi chuyển động được giảm, `shimmer` thành nhấp nháy. |
| `highlight` | `Color` | `"#ffffff33"` | Màu của dải shimmer. |
| `period` | `number` | 2000 (pulse), 1600 (shimmer) | Một chu kỳ, tính bằng mili giây. |
| `focusable` | `boolean` | `false` | Nhận focus và được đọc là `label`. Chỉ đọc một lần. Không có nó, các prop focus bị bỏ qua. |
| `label` | `string` | `"Loading"` | Với `focusable`, thứ mà trình đọc màn hình đọc. |
| `children` | `Element` | | Được vẽ bên trong; chúng nhấp nháy cùng khối. |

Shimmer cắt các phần tử con theo biên của khối (`clip`).

## Trạng thái

| Trạng thái | Giao diện |
| --- | --- |
| pulse | Độ trong suốt từ 100% xuống 50% rồi trở lại. |
| shimmer | Một dải, sáng hơn ở giữa, đi qua khối từ trái sang phải. |
| giảm chuyển động | Shimmer thành nhấp nháy; pulse giữ nguyên. |
| `$focus` (với `focusable`) | Giao diện `style.$focus` của bạn. |

## Focus và phím remote

- Không có `focusable`, skeleton không nhận focus; các list bỏ qua nó.
- Với `focusable`, nó là một đích focus như một [Button](/base/button): các phím mũi tên của [List](/base/list) chứa nó di chuyển lên nó và qua nó. Enter không làm gì trừ khi bạn truyền `onPress`.
- Khi nội dung tới, đặt `autofocus` cho phần tử thay thế khung giữ chỗ đang được focus, để focus ở lại chỗ người dùng đang đứng.

## Chuột và con trỏ

Với [`usePointer`](/base/pointer), hover lên một khung giữ chỗ focusable sẽ gán `$hover` cho nó, như mọi control; click chuyển focus tới nó và gọi `onPress` nếu có. Khung giữ chỗ không focusable bỏ qua con trỏ.

## Trợ năng

- Khung giữ chỗ focusable đọc `label` của nó; hãy gọi tên phần tử khi có thể (`"Loading Dune"`).
- Thông báo việc tải xong của cả màn hình bằng `useAnnounce()`, thay vì cho từng khung giữ chỗ.
- Pulse chỉ đổi độ trong suốt, nên được giữ khi chuyển động được giảm; shimmer chuyển động thì không.

## Adapter

Chạy trên mọi adapter: một box, một vùng cắt và đồng hồ vòng lặp dùng chung (xem [Host components](/base/host#chuyển-động)).

## Theme token

Không có: truyền giao diện qua props. [Skeleton có style](/components/skeleton) dùng theme.
