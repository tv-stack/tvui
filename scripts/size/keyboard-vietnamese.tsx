// The keyboard app with the opt-in Vietnamese layout (its letters and tone keys) in place of QWERTY.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Input, Keyboard, createKeyboardTarget, symbolsLayout, symbolsMoreLayout } from "@tv-ui/component";
import { vietnameseLayout } from "@tv-ui/component/keyboard/layouts";

createRenderer().render(() => {
  const target = createKeyboardTarget();
  return (
    <>
      <Input label="Name" extensions={[target.input]} />
      <Keyboard target={target} layouts={[vietnameseLayout, symbolsLayout, symbolsMoreLayout]} />
    </>
  );
});
