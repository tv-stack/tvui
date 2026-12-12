// The styled Input and a styled Keyboard bound to it, with the default layouts (QWERTY and the two
// number and symbol pages): what the keyboard costs.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, Keyboard, createKeyboardTarget } from "@tvui-kit/component";

createRenderer().render(() => {
  const target = createKeyboardTarget();
  return (
    <>
      <Input label="Name" extensions={[target.input]} />
      <Keyboard target={target} />
    </>
  );
});
