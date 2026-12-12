import { Show } from "solid-js";
import { Button } from "@tvui-kit/component";
import { TitleDetail } from "@tvui-kit/block/title-detail";
import { EpisodeList } from "@tvui-kit/block/episodes";
import { ContentRail } from "@tvui-kit/block/rail";
import { ErrorState } from "@tvui-kit/block/states";
import { byId, factsOf, history, similarTo } from "../data";
import { back, paths, push, watchPath } from "../router";
import { inList, toggleList } from "../state";
import { bars } from "../scrollbars";
import { inset, stage } from "../desktop";

export function TitleScreen(props: { id: string }) {
  const title = () => byId(props.id);
  return (
    <Show when={title()} fallback={<ErrorState title="Title not found" message="It may have left the catalog." onBack={back} />}>
      {(t) => {
        const started = () => history.find((h) => h.titleId === t().id && (h.progress ?? 0) < 1);
        return (
          <TitleDetail
            width={stage.width}
            height={stage.height}
            title={t().title}
            meta={factsOf(t())}
            tags={t().genres}
            description={t().description}
            credits={t().credits}
            poster={t().image}
            backdrop={t().backdrop}
            actions={
              <>
                <Button
                  label={`${started() ? "Resume" : "Play"} ${t().title}`}
                  onPress={() => push(watchPath(t().id, started()?.episodeId))}
                >
                  {started() ? "Resume" : "Play"}
                </Button>
                <Button variant="secondary" label={inList(t().id) ? "Remove from my list" : "Add to my list"} onPress={() => toggleList(t().id)}>
                  {inList(t().id) ? "In my list" : "My list"}
                </Button>
                <Button variant="ghost" onPress={() => push(watchPath(t().id, "trailer"))}>
                  Trailer
                </Button>
              </>
            }
          >
            <Show when={t().seasons}>
              {(seasons) => <EpisodeList seasons={seasons()} width={stage.width - 2 * inset} cardWidth={360} scrollBar={bars} onSelect={(e) => push(watchPath(t().id, String(e.id)))} />}
            </Show>
            <ContentRail title="More like this" width={stage.width - 2 * inset} scrollBar={bars} items={similarTo(t())} onSelect={(o) => push(paths.title(o.id))} />
          </TitleDetail>
        );
      }}
    </Show>
  );
}
