// A minimal app with the styled Button alone: the base the overlay apps are measured against. None
// of the opt-in modules may end up in it.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Button } from "@tvui-kit/component";

createRenderer().render(() => <Button>Play</Button>);
