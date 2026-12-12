// The opt-in keyboard layouts: import { vietnameseLayout } from "@tv-ui/base/keyboard/layouts",
// then <Keyboard layouts={[vietnameseLayout, symbolsLayout, symbolsMoreLayout]} />. Each layout is
// its own export, so an app ships only the layouts it imports. alphanumericGridLayout here draws
// its icons itself (the core one does not).
export * from "@tv-ui/core/keyboard-layouts";
export { alphanumericGridLayout } from "./grid";
