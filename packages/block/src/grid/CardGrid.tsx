import { For, Show, createMemo, createSignal, omit, type Element } from "solid-js";
import { Box, List, Text, useTheme, type ListProps, type OmitProps } from "@tvui-kit/component";
import { Card, cardHeight, type CardItem, type CardVariant } from "../card";
import { chunk, textOf } from "../shared/style";

export interface CardGridProps<T extends CardItem = CardItem> extends OmitProps<ListProps, "children" | "orientation" | "selected" | "onSelectedChange"> {
  /** Heading above the grid. */
  title?: string;
  items: readonly T[];
  /** Cards per row. Default 6 for posters, 4 for landscape. */
  columns?: number;
  variant?: CardVariant;
  /** Artwork width of each card. Default: the variant's. */
  cardWidth?: number;
  /** Shows titles under the cards. Default: the variant's (landscape only). */
  showText?: boolean;
  /** Space between rows. Default `spacing.lg`. */
  rowGap?: number;
  onSelect?: (item: T, index: number) => void;
  onFocusItem?: (item: T, index: number) => void;
  /** Draws each item instead of the default {@link Card}. */
  renderItem?: (item: T, index: number) => Element;
  /** Shown instead of the grid when `items` is empty. */
  fallback?: Element;
}

/**
 * Cards in rows of `columns`. The arrows move in two dimensions: Up and Down keep the column (or
 * the last card of a shorter row), and the grid scrolls to keep the focused row in view.
 */
export function CardGrid<T extends CardItem = CardItem>(props: CardGridProps<T>) {
  const theme = useTheme();
  const rest = omit(props, "title", "items", "columns", "variant", "cardWidth", "showText", "rowGap", "onSelect", "onFocusItem", "renderItem", "fallback", "height", "x", "y");
  const columns = () => props.columns ?? (props.variant === "landscape" ? 4 : 6);
  const rows = createMemo(() => chunk(props.items, columns()));
  // The column the focus is in, so moving to another row lands in the same column.
  const [column, setColumn] = createSignal(0);
  const rowHeight = () => cardHeight(theme, props.variant, props.cardWidth, props.showText);
  return (
    // With a height, the grid clips its rows to it; the list itself gets no height, as it scrolls by its own length.
    <Box direction="column" gap={theme.spacing.sm} x={props.x} y={props.y} width={props.width} height={props.height} clip={props.height !== undefined}>
      <Show when={props.title}>
        <Text {...textOf(theme, "md")}>{props.title}</Text>
      </Show>
      <Show when={props.items.length > 0} fallback={props.fallback}>
        <List
          scroll="auto"
          gap={props.rowGap ?? theme.spacing.lg}
          {...rest}
          orientation="vertical"
        >
          <For each={rows()}>
            {(row, r) => (
              <List orientation="horizontal" height={rowHeight()} selected={Math.min(column(), row.length - 1)} onSelectedChange={setColumn}>
                <For each={row}>
                  {(item, c) => {
                    const index = () => r() * columns() + c();
                    return props.renderItem ? (
                      props.renderItem(item, index())
                    ) : (
                      <Card
                        item={item}
                        variant={props.variant}
                        width={props.cardWidth}
                        showText={props.showText}
                        onPress={() => props.onSelect?.(item, index())}
                        onFocusChange={(focused) => {
                          if (!focused) return;
                          setColumn(c());
                          props.onFocusItem?.(item, index());
                        }}
                      />
                    );
                  }}
                </For>
              </List>
            )}
          </For>
        </List>
      </Show>
    </Box>
  );
}
