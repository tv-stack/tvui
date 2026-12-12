import { Show, createMemo, createSignal, omit, untrack } from "solid-js";
import { Tag as BaseTag, Text, type IconData, type OmitProps, type TagProps as BaseTagProps } from "@tvui-kit/base";
import { check, x } from "@tvui-kit/core/icons";
import { Icon } from "../icon";
import { toneColors, useTheme, type Tone } from "../theme";

/** `sm` (the `sm` type size) or `md` (the default, the `md` type size). */
export type TagSize = "sm" | "md";

export interface TagProps extends OmitProps<BaseTagProps, "children"> {
  /** The tag's text. Also announced, unless `label` is set. */
  children: string;
  /** Default `"secondary"`. */
  tone?: Tone;
  /** A transparent tag with a border in the tone's color. */
  outline?: boolean;
  size?: TagSize;
  /** Fully rounded ends. */
  pill?: boolean;
  /** An icon before the text. */
  icon?: IconData;
}

/**
 * A tag with the theme's look: the tone's fill (or its outline), the type size, `radius.sm` corners or
 * a pill. A tag that is a control takes the focus ring and scale; a selected one turns `colors.primary`
 * with a check; a removable one ends in a ×.
 */
export function Tag(props: TagProps) {
  const theme = useTheme();
  const selectable = untrack(() => props.pressed !== undefined || props.defaultPressed !== undefined || !!props.onPressedChange);
  // Mirrors the base tag's own state, to draw the check: the base keeps it, this one only follows.
  const [selected, setSelected] = createSignal(untrack(() => !!(props.pressed ?? props.defaultPressed)));
  const isSelected = createMemo(() => props.pressed ?? selected());
  const text = () => theme.typography[props.size === "sm" ? "sm" : "md"];
  const height = () => text().lineHeight + (props.size === "sm" ? theme.spacing.xs : theme.spacing.sm);
  const iconPx = () => Math.round(text().fontSize * 0.9);
  const colors = () => {
    if (isSelected()) return toneColors(theme, "primary");
    return toneColors(theme, props.tone ?? "secondary");
  };
  const outline = () => !!props.outline && !isSelected();
  const fill = () => (outline() ? "#00000000" : colors().fill);
  const foreground = () => (outline() ? (props.tone === "secondary" || !props.tone ? theme.colors.foreground : colors().fill) : colors().foreground);
  const outlineColor = () => (props.tone === "secondary" || !props.tone ? theme.colors.border : colors().fill);
  const rest = omit(props, "children", "tone", "outline", "size", "pill", "icon", "label", "onPressedChange");
  const icon = (data: IconData) => <Icon icon={data} size={iconPx()} color={foreground()} strokeWidth={2.5} />;
  return (
    <BaseTag
      style={{
        direction: "row",
        align: "center",
        gap: theme.spacing.xs,
        height: height(),
        padding: [0, props.size === "sm" ? theme.spacing.sm : theme.spacing.md],
        color: fill(),
        radius: props.pill ? theme.radius.full : theme.radius.sm,
        // Base values for every key a state sets: leaving a state restores them from here.
        scale: 1,
        alpha: 1,
        border: outline() ? { width: 2, color: outlineColor() } : { width: 0, color: theme.colors.ring },
        $focus: { scale: theme.focus.scale, border: { width: theme.focus.ringWidth, color: theme.colors.ring } },
        $disabled: { alpha: 0.4 },
      }}
      transition={{ scale: { duration: theme.motion.duration, easing: theme.motion.easing }, color: { duration: theme.motion.duration } }}
      label={props.label ?? props.children}
      onPressedChange={
        selectable
          ? (next: boolean) => {
              setSelected(next);
              props.onPressedChange?.(next);
            }
          : undefined
      }
      {...rest}
    >
      <Show when={selectable && isSelected()} fallback={props.icon ? icon(props.icon) : undefined}>
        {icon(check)}
      </Show>
      <Text fontFamily={theme.typography.fontFamily} fontSize={text().fontSize} lineHeight={text().lineHeight} color={foreground()}>
        {props.children}
      </Text>
      <Show when={props.onRemove}>{icon(x)}</Show>
    </BaseTag>
  );
}

