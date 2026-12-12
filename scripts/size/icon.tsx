// The styled Input and two icons: the Icon module, two icons of the set, and the image extension.
import { createRendererWith } from "@tvui-kit/adapter-solidtv";
import { image } from "@tvui-kit/adapter-solidtv/image";
import { Icon, Input } from "@tvui-kit/component";
import { search, star } from "@tvui-kit/component/icons";

createRendererWith([image]).render(() => <Input label="Search" prefix={<Icon icon={search} />} suffix={<Icon icon={star} fill />} />);
