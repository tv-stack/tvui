// The styled Input and a styled Keyboard bound to it, with the default layouts (QWERTY and the two
// number and symbol pages): what the keyboard costs.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Input, Keyboard, createKeyboardTarget } from "@tv-ui/component";

createRenderer().render(() => {
  const target = createKeyboardTarget();
  return (
    <>
      <Input label="Name" extensions={[target.input]} />
      <Keyboard target={target} />
    </>
  );
});
