// The keyboard app with every opt-in layout imported: the most an app can pay for layouts.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Input, Keyboard, createKeyboardTarget, defaultKeyboardLayouts } from "@tv-ui/component";
import * as layouts from "@tv-ui/component/keyboard/layouts";

createRenderer().render(() => {
  const target = createKeyboardTarget();
  return (
    <>
      <Input label="Name" extensions={[target.input]} />
      <Keyboard target={target} layouts={[...Object.values(layouts), ...defaultKeyboardLayouts]} />
    </>
  );
});
