// The styled Input and two icons: the Icon module, two icons of the set, and the image extension.
import { createRendererWith } from "@tv-ui/adapter-solidtv";
import { image } from "@tv-ui/adapter-solidtv/image";
import { Icon, Input } from "@tv-ui/component";
import { search, star } from "@tv-ui/component/icons";

createRendererWith([image]).render(() => <Input label="Search" prefix={<Icon icon={search} />} suffix={<Icon icon={star} fill />} />);
