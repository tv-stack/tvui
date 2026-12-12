import { Button } from "@tvui-kit/component";
import { HeroBanner } from "@tvui-kit/block/hero";
import { ContinueWatchingRail } from "@tvui-kit/block/continue-watching";
import { ContentRail } from "@tvui-kit/block/rail";
import { factsOf, genres, history, titles, type HistoryItem, type Title } from "../data";
import { paths, push, watchPath } from "../router";
import { Shell } from "./Shell";
import { bars } from "../scrollbars";
import { inset, stage } from "../desktop";

const open = (t: Title) => push(paths.title(t.id));
const resume = (h: HistoryItem) => push(watchPath(h.titleId, h.episodeId));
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
            <Button label={`Play ${featured.title}`} onPress={() => push(watchPath(featured.id))}>
              Play
            </Button>
            <Button variant="secondary" onPress={() => open(featured)}>
              More info
            </Button>
          </>
        }
      />
      <ContinueWatchingRail x={inset} width={stage.width - inset} items={history} onSelect={resume} scrollBar={bars} />
      <ContentRail x={inset} width={stage.width - inset} title="Trending now" items={titles.slice(1, 13)} onSelect={open} scrollBar={bars} />
      {genres.slice(0, 4).map((genre) => (
        <ContentRail x={inset} width={stage.width - inset} title={genre} items={titles.filter((t) => t.genres.includes(genre))} onSelect={open} scrollBar={bars} />
      ))}
    </Shell>
  );
}
