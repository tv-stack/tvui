// The keyboard app with the opt-in Vietnamese layout (its letters and tone keys) in place of QWERTY.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, Keyboard, createKeyboardTarget, symbolsLayout, symbolsMoreLayout } from "@tvui-kit/component";
import { vietnameseLayout } from "@tvui-kit/component/keyboard/layouts";

createRenderer().render(() => {
  const target = createKeyboardTarget();
  return (
    <>
      <Input label="Name" extensions={[target.input]} />
      <Keyboard target={target} layouts={[vietnameseLayout, symbolsLayout, symbolsMoreLayout]} />
    </>
  );
});
