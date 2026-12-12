// Live versions of the examples on docs/block/hero.
import { Button } from "@tvui-kit/component";
import { HeroBanner } from "@tvui-kit/block/hero";
import { photo } from "./data";

export const usage = () => (
  <HeroBanner
    autofocus
    width={1600}
    height={760}
    contentWidth={860}
    eyebrow="New season"
    title="The Glass Orchard"
    meta={["2025", "TV-14", "3 seasons", "Drama"]}
    description="Three siblings inherit a failing orchard and a secret buried under its oldest tree."
    image={photo("hero-orchard", 1600, 760)}
    actions={
      <>
        <Button onPress={() => console.log("play")}>Play</Button>
        <Button variant="secondary">More info</Button>
      </>
    }
  />
);
