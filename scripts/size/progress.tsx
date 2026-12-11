// The styled Input plus a Progress bar: the progress modules and the loop clock (the adapter's timer fallback).
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, Progress } from "@tvui-kit/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <Progress label="Downloading" value={40} />
  </>
));
