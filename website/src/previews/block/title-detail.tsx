// Live versions of the examples on docs/block/title-detail.
import { Button } from "@tvui-kit/component";
import { TitleDetail } from "@tvui-kit/block/title-detail";
import { EpisodeList } from "@tvui-kit/block/episodes";
import { photo, seasons } from "./data";

export const usage = () => (
  <TitleDetail
    width={1600}
    height={840}
    title="Northern Line"
    meta={["2023", "TV-14", "2 seasons"]}
    tags={["Drama", "Mystery", "Slow burn"]}
    description="Strangers on the last train north discover the line does not end where the map says it does."
    credits="Starring A. Example, B. Sample"
    poster={photo("poster-2", 320, 480)}
    backdrop={photo("backdrop-northern", 1600, 840)}
    actions={
      <>
        <Button onPress={() => console.log("play")}>Play S1 E1</Button>
        <Button variant="secondary">My list</Button>
        <Button variant="ghost">Trailer</Button>
      </>
    }
  >
    <EpisodeList seasons={seasons} width={1472} cardWidth={320} onSelect={(e) => console.log("play", e.title)} />
  </TitleDetail>
);
