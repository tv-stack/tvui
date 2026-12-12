import { createEffect, omit, type Element } from "solid-js";
import type { Orientation } from "@tvui-kit/core";
import { Box, useAnnounce, type BoxProps, type OmitProps } from "../host";
import { List } from "../list";

export interface EmptyProps extends OmitProps<BoxProps, "children" | "title"> {
  /** An icon, an image or an avatar, first. */
  media?: Element;
  /** The heading: what is missing ("No results"). */
  title?: Element;
  /** Why, and what to do next. */
  description?: Element;
  /** Buttons for what to do next, in a focus list: the remote moves between them. */
  actions?: Element;
  /** The actions' line: `horizontal` moves with Left and Right, `vertical` with Up and Down. Read once. Default `horizontal`. */
  actionsOrientation?: Orientation;
  /** Space between the actions. Default 16. */
  actionsGap?: number;
  /** Focuses the first action when the empty state appears. */
  autofocus?: boolean;
  /** Anything else, after the actions (an input, a help link). */
  children?: Element;
  /** Spoken when it appears with `speak`: the title and the description, as text. */
  label?: string;
  /** Speaks `label` when the empty state appears. Default `false`. */
  speak?: boolean;
}

/**
 * An unstyled empty state: why there is nothing to show (no results, an empty list, a first visit)
 * and what to do next. Its parts sit in a column in a fixed order (media, title, description,
 * actions, the rest), centered unless you set `align`. It takes no focus itself; its actions do.
 */
export function Empty(props: EmptyProps): Element {
  const say = useAnnounce();
  const rest = omit(props, "media", "title", "description", "actions", "actionsOrientation", "actionsGap", "autofocus", "children", "label", "speak");
  createEffect(
    () => (props.speak ? props.label : undefined),
    (label) => {
      if (label) say(label);
    },
  );
  return (
    <Box direction="column" align="center" {...rest}>
      {props.media}
      {props.title}
      {props.description}
      {props.actions ? (
        <List orientation={props.actionsOrientation} gap={props.actionsGap ?? 16} autofocus={props.autofocus}>
          {props.actions}
        </List>
      ) : null}
      {props.children}
    </Box>
  );
}
