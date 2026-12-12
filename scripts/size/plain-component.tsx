// A minimal app with the styled Input alone: none of the opt-in Input modules may end up in it.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Input } from "@tv-ui/component";

createRenderer().render(() => <Input label="Name" />);
