// The keyboard app with the opt-in alphanumeric grid layout (and its three icons) in the outline look.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, Keyboard, createKeyboardTarget, symbolsLayout, symbolsMoreLayout } from "@tvui-kit/component";
import { alphanumericGridLayout } from "@tvui-kit/component/keyboard/layouts";

createRenderer().render(() => {
  const target = createKeyboardTarget();
  return (
    <>
      <Input label="Name" extensions={[target.input]} />
      <Keyboard target={target} variant="outline" layouts={[alphanumericGridLayout, symbolsLayout, symbolsMoreLayout]} />
    </>
  );
});
