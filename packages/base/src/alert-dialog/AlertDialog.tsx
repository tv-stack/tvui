import { type Element } from "solid-js";
import { Dialog, type DialogProps } from "../dialog";

export interface AlertDialogProps extends DialogProps {}

/**
 * An unstyled alert dialog: a {@link Dialog} that interrupts for a decision. A press outside does not
 * close it (`closeOnPressOutside` defaults to `false`), and its title and description are spoken at
 * once, stopping what was being said. Back still cancels it unless `closeOnBack` is `false`. Put the
 * least destructive action first: it takes the focus.
 */
export function AlertDialog(props: AlertDialogProps): Element {
  return (
    <Dialog
      {...props}
      closeOnPressOutside={props.closeOnPressOutside ?? false}
      urgent={props.urgent ?? true}
    />
  );
}
