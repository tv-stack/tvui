// The keyboard app with every opt-in layout imported: the most an app can pay for layouts.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, Keyboard, createKeyboardTarget, defaultKeyboardLayouts } from "@tvui-kit/component";
import * as layouts from "@tvui-kit/component/keyboard/layouts";

createRenderer().render(() => {
  const target = createKeyboardTarget();
  return (
    <>
      <Input label="Name" extensions={[target.input]} />
      <Keyboard target={target} layouts={[...Object.values(layouts), ...defaultKeyboardLayouts]} />
    </>
  );
});
