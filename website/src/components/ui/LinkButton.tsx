import * as stylex from "@stylexjs/stylex";
import { Button } from "@ui-sdk/solid/button";
import { colors } from "../../styles/tokens.stylex";
import { cx } from "../../styles/site";

const styles = stylex.create({
  button: {
    height: "2.5rem",
    paddingInline: "1.25rem",
    fontSize: 15,
    textDecoration: "none",
    borderColor: colors.foreground,
    backgroundColor: { default: "transparent", ":hover": colors.muted },
  },
  // Solid: the foreground colour, no hover change.
  solid: {
    backgroundColor: { default: colors.foreground, ":hover": colors.foreground },
    color: colors.background,
  },
});

// A link that looks like a button: a ui-sdk Button rendered as <a>, so it keeps link semantics.
// Rendered on the server only (no client directive); a link needs no script.
export default function LinkButton(props: { href: string; text: string; solid?: boolean }) {
  return (
    <Button
      class={cx(styles.button, props.solid && styles.solid)}
      data-variant={props.solid ? "solid" : undefined}
      render={(p) => <a {...p} href={props.href} />}
    >
      {props.text}
    </Button>
  );
}
