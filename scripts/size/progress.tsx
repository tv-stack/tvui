// The styled Input plus a Progress bar: the progress modules and the loop clock (the adapter's timer fallback).
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Input, Progress } from "@tv-ui/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <Progress label="Downloading" value={40} />
  </>
));
