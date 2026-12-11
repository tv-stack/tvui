import { omit } from "solid-js";
import { Column, Row, type ColumnProps, type RowProps } from "@solidtv/solid/primitives";

export { VirtualColumn, VirtualRow, type VirtualProps } from "@solidtv/solid/primitives";

export interface ListProps extends RowProps, ColumnProps {
  /** `horizontal` moves focus with Left/Right (a Row); `vertical` with Up/Down (a Column). Read once. */
  orientation?: "horizontal" | "vertical";
}

/** A focus-managed list: one Row or Column from @solidtv/solid, picked by `orientation`. */
export function List(props: ListProps) {
  const rest = omit(props, "orientation");
  return props.orientation === "vertical" ? <Column {...rest} /> : <Row {...rest} />;
}
