// The styled Input plus Skeleton placeholders.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Input, Skeleton, SkeletonText } from "@tv-ui/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <Skeleton width={320} height={180} />
    <SkeletonText />
  </>
));
