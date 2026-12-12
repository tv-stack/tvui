import { Show, createContext, createEffect, createSignal, omit, onCleanup, untrack, useContext, type Accessor, type Element } from "solid-js";
import { isDismissKey, timeLeft } from "@tvui-kit/core";
import { Button, type ButtonProps } from "../button";
import { Box, useAnnounce, type BoxProps, type HostPointerEvent } from "../host";

/** Why an alert closed: an action that closes it, Back (or Escape) on one of its actions, its `duration` running out, or `close()`. */
export type AlertCloseReason = "action" | "back" | "timeout" | "close";

export interface AlertStateProps {
  /** Controlled visibility. When set, the alert only closes through `onOpenChange`. */
  open?: boolean;
  /** Initial visibility when uncontrolled. Default `true`. */
  defaultOpen?: boolean;
  /** Called with `false` when the alert asks to close. */
  onOpenChange?: (open: boolean) => void;
  /** Called with the reason when the alert asks to close. */
  onClose?: (reason: AlertCloseReason) => void;
  /**
   * Closes by itself after this many milliseconds on screen, for a passing message ("Saved"). The
   * countdown pauses while one of its actions has focus or the pointer, and resumes after.
   */
  duration?: number;
  /** Back (or Escape) on one of its actions closes it. Default `true`. */
  dismissible?: boolean;
  /** Spoken when the alert appears (and each time it opens again). */
  label?: string;
  /** Interrupts what the screen reader is saying, for an urgent alert (an error). Default `false`: queued. */
  assertive?: boolean;
}

export interface AlertState {
  open: Accessor<boolean>;
  /** Asks the alert to close: hides it when uncontrolled, and reports it. */
  close(reason?: AlertCloseReason): void;
  /** Pauses the `duration` countdown while any holder is on (`key` names the holder). */
  hold(key: object, on: boolean): void;
  /** Whether Back closes it. */
  dismissible: Accessor<boolean>;
}

const AlertContext = createContext<AlertState | null>(null);

/** The alert an {@link AlertAction} sits in, or `null`. */
export function useAlert(): AlertState | null {
  return useContext(AlertContext);
}

/**
 * The state of an alert: visibility (controlled or not), the close reasons, the announcement when
 * it opens and the `duration` countdown. Call it during setup; for an alert of your own.
 */
export function createAlert(props: AlertStateProps): AlertState {
  const say = useAnnounce();
  const [own, setOwn] = createSignal(untrack(() => props.defaultOpen ?? true));
  const open = () => props.open ?? own();
  // Written from an action's cleanup too (an action that unmounts lets go), hence ownedWrite.
  const [holders, setHolders] = createSignal<ReadonlySet<object>>(new Set(), { ownedWrite: true });
  const close = (reason: AlertCloseReason = "close") => {
    if (!untrack(open)) return;
    if (props.open === undefined) setOwn(false);
    props.onOpenChange?.(false);
    props.onClose?.(reason);
  };

  createEffect(
    () => (open() ? (props.label ?? "") : null),
    (label) => {
      if (label) say(label, { interrupt: !!untrack(() => props.assertive) });
    },
  );

  // The countdown: what is left of `duration`, kept across pauses; a fresh one each time it opens.
  let remaining = 0;
  let startedAt = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const stop = () => {
    if (timer === undefined) return;
    clearTimeout(timer);
    timer = undefined;
    remaining = timeLeft(remaining, startedAt, Date.now());
  };
  createEffect(
    () => ({ open: open(), duration: props.duration }),
    (now, before) => {
      stop();
      if (now.open && (!before?.open || before.duration !== now.duration)) remaining = now.duration ?? 0;
    },
  );
  createEffect(
    () => open() && !!props.duration && holders().size === 0,
    (run) => {
      stop();
      if (!run) return;
      startedAt = Date.now();
      timer = setTimeout(() => {
        timer = undefined;
        close("timeout");
      }, remaining);
    },
  );
  onCleanup(stop);

  return {
    open,
    close,
    hold(key, on) {
      const next = new Set(untrack(holders));
      if (on) next.add(key);
      else next.delete(key);
      setHolders(next);
    },
    dismissible: () => props.dismissible !== false,
  };
}

export interface AlertProps extends AlertStateProps, BoxProps {}

/**
 * An unstyled alert: a message that needs the user's attention, shown in the layout (not over it).
 * It is spoken when it appears; it can close by itself after `duration`; Back on one of its
 * {@link AlertAction}s closes it. Lay out its content and actions as you like. Nothing is drawn while closed.
 */
export function Alert(props: AlertProps): Element {
  const state = createAlert(props);
  const rest = omit(props, "open", "defaultOpen", "onOpenChange", "onClose", "duration", "dismissible", "label", "assertive");
  return (
    <Show when={state.open()}>
      <AlertContext value={state}>
        <Box {...rest} />
      </AlertContext>
    </Show>
  );
}

export interface AlertActionProps extends ButtonProps {
  /** Closes the alert after `onPress` (a Dismiss, an Undo). Default `false`. */
  closes?: boolean;
}

/**
 * A Button inside an {@link Alert}: Back (or Escape) on it closes a dismissible alert, focus or the
 * pointer on it pauses the alert's countdown, and with `closes` a press closes it too. Outside an
 * alert, a plain Button.
 */
export function AlertAction(props: AlertActionProps): Element {
  const alert = useAlert();
  const focusKey = {};
  const hoverKey = {};
  const rest = omit(props, "closes", "onKeyDown", "onFocusChange", "onHover", "onPress");
  onCleanup(() => {
    alert?.hold(focusKey, false);
    alert?.hold(hoverKey, false);
  });
  return (
    <Button
      {...rest}
      onKeyDown={(e) => {
        if (props.onKeyDown?.(e) === true) return true;
        if (alert && alert.dismissible() && isDismissKey(e.key)) {
          alert.close("back");
          return true;
        }
        return false;
      }}
      onFocusChange={(focused) => {
        alert?.hold(focusKey, focused);
        props.onFocusChange?.(focused);
      }}
      onHover={(e: HostPointerEvent | null) => {
        alert?.hold(hoverKey, !!e);
        props.onHover?.(e);
      }}
      onPress={() => {
        props.onPress?.();
        if (props.closes) alert?.close("action");
      }}
    />
  );
}
