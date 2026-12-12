import { For, Show, omit, type Accessor, type Element } from "solid-js";
import { Box, List, Text, useTheme, type ListProps, type OmitProps } from "@tvui-kit/component";
import { Card, cardHeight, type CardItem, type CardVariant } from "../card";
import { lineOf, textOf } from "../shared/style";

export interface ContentRailProps<T extends CardItem = CardItem> extends OmitProps<ListProps, "children" | "orientation" | "height"> {
  /** Heading above the row. */
  title?: string;
  items: readonly T[];
  /** Card shape. Default `poster`. */
  variant?: CardVariant;
  /** Artwork width of each card. Default: the variant's (240 or 400). */
  cardWidth?: number;
  /** Shows titles under the cards. Default: the variant's (landscape only). */
  showText?: boolean;
  /** Enter on a card. */
  onSelect?: (item: T, index: number) => void;
  /** A card received focus: update a hero or a preview with it. */
  onFocusItem?: (item: T, index: number) => void;
  /** Draws each item instead of the default {@link Card}. Give it a fixed height (`height`). */
  renderItem?: (item: T, index: Accessor<number>) => Element;
  /** Height of the row of cards, with `renderItem`. Default: the card's full height. */
  height?: number;
}

/**
 * A titled horizontal row of cards. Left and Right move between cards, and the row scrolls to keep
 * the focused one in view; stack rails in a vertical `List` and Up and Down move between them.
 */
export function ContentRail<T extends CardItem = CardItem>(props: ContentRailProps<T>) {
  const theme = useTheme();
  const rest = omit(props, "title", "items", "variant", "cardWidth", "showText", "onSelect", "onFocusItem", "renderItem", "height", "width", "x", "y");
  const rowHeight = () => props.height ?? cardHeight(theme, props.variant, props.cardWidth, props.showText);
  const titleHeight = () => (props.title ? lineOf(theme, "md") + theme.spacing.xs : 0);
  return (
    <Box direction="column" gap={theme.spacing.xs} x={props.x} y={props.y} width={props.width} height={titleHeight() + rowHeight()}>
      <Show when={props.title}>
        <Text {...textOf(theme, "md")}>{props.title}</Text>
      </Show>
      {/* No width on the list: it scrolls by its own length against the screen (or a clipping parent). */}
      <List
        height={rowHeight()}
        scroll="auto"
        {...rest}
        orientation="horizontal"
      >
        <For each={props.items}>
          {(item, index) =>
            props.renderItem ? (
              props.renderItem(item, index)
            ) : (
              <Card
                item={item}
                variant={props.variant}
                width={props.cardWidth}
                showText={props.showText}
                onPress={() => props.onSelect?.(item, index())}
                onFocusChange={(focused) => focused && props.onFocusItem?.(item, index())}
              />
            )
          }
        </For>
      </List>
    </Box>
  );
}
