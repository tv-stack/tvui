// The styled Input plus Skeleton placeholders.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input, Skeleton, SkeletonText } from "@tvui-kit/component";

createRenderer().render(() => (
  <>
    <Input label="Name" />
    <Skeleton width={320} height={180} />
    <SkeletonText />
  </>
));
