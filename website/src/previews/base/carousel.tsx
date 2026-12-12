// Live versions of the examples on docs/base/carousel.
import { For } from "solid-js";
import { Box, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPagination, CarouselPrevious, Icon, Image, useCarousel } from "@tvui-kit/base";
import { chevronLeft, chevronRight } from "@tvui-kit/base/icons";
import { img, titles } from "../assets";
import { usePalette } from "./look";

// The arrows sit on the picture: a dark disc with a light chevron, whatever the page's theme.
const button = {
  width: 64,
  height: 64,
  radius: 32,
  color: "#262626ff",
  direction: "row",
  justify: "center",
  align: "center",
  alpha: 1,
  border: { width: 0, color: "#3b82f6ff" },
  $focus: { border: { width: 4, color: "#3b82f6ff" } },
  $disabled: { alpha: 0.3 },
} as const;

export const usage = () => {
  const p = usePalette();
  return (
    <Carousel count={titles.length} label="Featured" itemLabel={(i) => titles[i]!.title} width={1120} height={720}>
      <CarouselContent width={1120} height={630} autofocus>
        <For each={titles}>
          {(t) => (
            <CarouselItem>
              <Image src={img(`${t.id}-wide.jpg`)} width={1120} height={630} />
            </CarouselItem>
          )}
        </For>
      </CarouselContent>
      <CarouselPrevious x={24} y={283} style={button}>
        <Icon icon={chevronLeft} size={36} color="#fafafaff" />
      </CarouselPrevious>
      <CarouselNext x={1032} y={283} style={button}>
        <Icon icon={chevronRight} size={36} color="#fafafaff" />
      </CarouselNext>
      <CarouselPagination x={484} y={666} gap={12} markerSize={() => ({ width: 24, height: 24 })}>
        {(_, selected) => <Box width={24} height={24} radius={12} color={selected() ? p.text : p.line} />}
      </CarouselPagination>
    </Carousel>
  );
};

function Poster(props: { index: number; id: string }) {
  const c = useCarousel();
  const p = usePalette();
  const ring = () => c.focused() && c.selected() === props.index;
  return (
    <CarouselItem>
      <Image src={img(`${props.id}-tall.jpg`)} width={288} height={432} />
      {/* A border is drawn outside its box: inset by its width, it lines the poster's edge. */}
      <Box x={4} y={4} width={280} height={424} border={{ width: ring() ? 4 : 0, color: p.accent }} />
    </CarouselItem>
  );
}

export const multiple = () => (
  <Carousel count={titles.length * 2} label="Popular" width={1600} height={432}>
    <CarouselContent width={1600} height={432} perView={5} gap={40} autofocus>
      <For each={[...titles, ...titles]}>{(t, i) => <Poster index={i()} id={t.id} />}</For>
    </CarouselContent>
  </Carousel>
);

export const loop = () => (
  <Carousel count={titles.length} defaultSelected={1} loop autoplay={2500} label="Trailers" width={1600} height={450}>
    <CarouselContent width={1600} height={450} itemSize={800} gap={24} align="center" autofocus>
      <For each={titles}>
        {(t) => (
          <CarouselItem>
            <Image src={img(`${t.id}-wide.jpg`)} width={800} height={450} />
          </CarouselItem>
        )}
      </For>
    </CarouselContent>
  </Carousel>
);

export const vertical = () => (
  <Carousel count={titles.length} orientation="vertical" label="News" width={800} height={450}>
    <CarouselContent width={800} height={450} autofocus>
      <For each={titles}>
        {(t) => (
          <CarouselItem>
            <Image src={img(`${t.id}-wide.jpg`)} width={800} height={450} />
          </CarouselItem>
        )}
      </For>
    </CarouselContent>
  </Carousel>
);
