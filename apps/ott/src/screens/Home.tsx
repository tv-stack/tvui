import { Button } from "@tvui-kit/component";
import { HeroBanner } from "@tvui-kit/block/hero";
import { ContinueWatchingRail } from "@tvui-kit/block/continue-watching";
import { ContentRail } from "@tvui-kit/block/rail";
import { factsOf, genres, history, titles, type HistoryItem, type Title } from "../data";
import { push } from "../router";
import { Shell } from "./Shell";
import { bars } from "../scrollbars";

const open = (t: Title) => push({ name: "title", id: t.id });
const resume = (h: HistoryItem) => push({ name: "player", id: h.titleId, episodeId: h.episodeId });
const featured = titles[0]!;

export function Home() {
  return (
    <Shell section="home">
      <HeroBanner
        autofocus
        eyebrow="New season"
        title={featured.title}
        meta={[...factsOf(featured), featured.genres.join(", ")]}
        description={featured.description}
        image={featured.backdrop}
        height={600}
        actions={
          <>
            <Button label={`Play ${featured.title}`} onPress={() => push({ name: "player", id: featured.id })}>
              Play
            </Button>
            <Button variant="secondary" onPress={() => open(featured)}>
              More info
            </Button>
          </>
        }
      />
      <ContinueWatchingRail x={64} width={1856} items={history} onSelect={resume} scrollBar={bars} />
      <ContentRail x={64} width={1856} title="Trending now" items={titles.slice(1, 13)} onSelect={open} scrollBar={bars} />
      {genres.slice(0, 4).map((genre) => (
        <ContentRail x={64} width={1856} title={genre} items={titles.filter((t) => t.genres.includes(genre))} onSelect={open} scrollBar={bars} />
      ))}
    </Shell>
  );
}
