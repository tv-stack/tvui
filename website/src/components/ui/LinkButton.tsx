import { Button } from "@ui-sdk/solid/button";

// A link that looks like a button: a ui-sdk Button rendered as <a>, so it keeps link semantics.
// Rendered on the server only (no client directive); a link needs no script.
export default function LinkButton(props: { href: string; text: string; solid?: boolean }) {
  return (
    <Button data-variant={props.solid ? "solid" : undefined} render={(p) => <a {...p} href={props.href} />}>
      {props.text}
    </Button>
  );
}
