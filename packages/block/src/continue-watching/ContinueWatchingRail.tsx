import { Show, createMemo, omit } from "solid-js";
import type { OmitProps } from "@tvui-kit/component";
import type { CardItem } from "../card";
import { ContentRail, type ContentRailProps } from "../rail";

export interface ContinueWatchingRailProps<T extends CardItem = CardItem> extends OmitProps<ContentRailProps<T>, "variant" | "title"> {
  /** Heading. Default "Continue watching". */
  title?: string;
  /** Keeps finished items (progress 1 and above) in the row. Default `false`. */
  keepFinished?: boolean;
}

/**
 * The row of titles the viewer started: landscape cards with a progress bar and the title and
 * subtitle (an episode, the time left) under them. Items with no progress, or finished ones, are
 * left out. Renders nothing when no item is left, so a home screen can always include it.
 */
export function ContinueWatchingRail<T extends CardItem = CardItem>(props: ContinueWatchingRailProps<T>) {
  const rest = omit(props, "title", "items", "keepFinished");
  const items = createMemo(() => props.items.filter((i) => (i.progress ?? 0) > 0 && (props.keepFinished || (i.progress ?? 0) < 1)));
  return (
    <Show when={items().length > 0}>
      <ContentRail {...rest} title={props.title ?? "Continue watching"} items={items()} variant="landscape" />
    </Show>
  );
}
