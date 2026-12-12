// A minimal app with the styled Button alone: the base the overlay apps are measured against. None
// of the opt-in modules may end up in it.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Button } from "@tv-ui/component";

createRenderer().render(() => <Button>Play</Button>);
