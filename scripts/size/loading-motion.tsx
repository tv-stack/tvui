// Every loading indicator, with the adapter's motion extension (animation frames, reduced motion).
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { motion } from "@tv-ui/adapter-solidtv/motion";
import { Input, Progress, ProgressCircle, Shimmer, Skeleton, Spinner } from "@tv-ui/component";

createRendererWith([motion]).render(() => (
  <>
    <Input label="Name" />
    <Progress value={40} />
    <ProgressCircle indeterminate />
    <Spinner />
    <Skeleton width={320} height={180} />
    <Shimmer>Thinking…</Shimmer>
  </>
));
