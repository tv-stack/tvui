import { createEffect, createMemo, createSignal, onCleanup, untrack, type Accessor } from "solid-js";
import {
  applyFormat,
  caret,
  caretX,
  clampSelection,
  createHistory,
  editText,
  filterEdit,
  formatInputMode,
  indexAtX,
  lineOf,
  recordHistory,
  redoHistory,
  scrollIntoView,
  selectionRange,
  textKeyAction,
  textLength,
  undoHistory,
  unformatText,
  wordAt,
  wrapLines,
  type MeasureText,
  type TextEditState,
  type TextFormat,
  type TextLine,
  type TextSelection,
} from "@tvui-kit/core";
import { useAnnounce, useTextInput, type HostKeyEvent, type HostPointerEvent, type TextInputHandle, type TextInputSession } from "../host";

export type { TextSelection, TextFormat, NumberFormat } from "@tvui-kit/core";

export interface TextFieldProps {
  /** Controlled value. When set, the field changes only when you update it from `onValueChange`. */
  value?: string;
  /** Initial value when uncontrolled. */
  defaultValue?: string;
  /** Called with the new value on every edit; with a `format`, the second argument is the value without it. */
  onValueChange?: (value: string, unformatted: string) => void;
  /** Shown while the value is empty. */
  placeholder?: string;
  /** Takes no focus and no edits. */
  disabled?: boolean;
  /** Takes focus, a caret and a selection, and can be copied from, but refuses edits. */
  readOnly?: boolean;
  /** Draws every character as `maskChar` (a password). Copy and cut are refused. */
  masked?: boolean;
  /** At most this many characters; typed and pasted text is cut to fit. */
  maxLength?: number;
  /** Every value must match it (test the whole value: `/^\d*$/`); an edit that breaks it is refused. */
  pattern?: RegExp;
  /** Returns whether a value is allowed; an edit that makes it false is refused. */
  allow?: (value: string) => boolean;
  /** Shapes the value as it is typed: a pattern such as `"(999) 999-9999"`, or a number format. */
  format?: TextFormat;
  /** The on-screen keyboard to ask the platform for. Default: from `format`, else `"text"`. */
  inputMode?: TextInputSession["inputMode"];
  /** Several lines: Enter breaks the line, Up and Down move between lines. */
  multiline?: boolean;
  /** Escape (or Back) while editing clears a non-empty value first, and leaves editing only when empty. */
  clearOnEscape?: boolean;
  /** Called with the value on Enter while editing one line; editing then ends. */
  onSubmit?: (value: string) => void;
  /** Called with `true` when editing starts and `false` when it ends. */
  onEditingChange?: (editing: boolean) => void;
  /** Called with pasted text before it is inserted. Return `true` to handle it yourself: nothing is inserted. */
  onPaste?: (text: string) => boolean | void;
}

/** What the field needs from its view to place the caret: the font's measure and the viewport's size. */
export interface TextFieldView {
  /** Width of a run of text in the field's font. */
  measure: MeasureText;
  /** Width of the area the text is drawn in; 0 while unknown (one line then never scrolls). */
  width: Accessor<number>;
  /** Height of one line. */
  lineHeight: Accessor<number>;
  /** Lines shown at once by a multi-line field; more scroll. */
  rows: Accessor<number>;
  /** Hidden characters are drawn as this. */
  maskChar: Accessor<string>;
  /** Room kept between the caret and the viewport's edge when it scrolls. */
  margin?: Accessor<number>;
}

export interface TextRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface TextField {
  value: Accessor<string>;
  selection: Accessor<TextSelection>;
  /** Whether the field is being edited: it then has a caret and takes text. */
  editing: Accessor<boolean>;
  /** The value as drawn: the mask characters of a masked field. */
  display: Accessor<string>;
  /** The display in lines (one, for a one-line field). */
  lines: Accessor<TextLine[]>;
  /** Lines the view shows at once: a multi-line field's height, in lines. */
  rows: Accessor<number>;
  /** The caret, in content coordinates (before scrolling). */
  caret: Accessor<TextRect>;
  /** The selection's highlight, one rectangle per line it covers. */
  selectionRects: Accessor<TextRect[]>;
  /** How far the content is scrolled left and up, to keep the caret in view. */
  scroll: Accessor<{ x: number; y: number }>;
  /** Whether a blinking caret is in its visible phase. */
  caretOn: Accessor<boolean>;
  /** Starts editing, with the caret at the end or the given selection. Call it from a key or a click. */
  startEditing(selection?: TextSelection): void;
  stopEditing(): void;
  /** Sets the value as an edit (undo restores it), e.g. from a clear button. */
  setValue(value: string): void;
  /** Selects a range, or the whole value. */
  select(selection?: TextSelection): void;
  /** The field's key handler: a `Focusable`'s `onKeyDown`. */
  onKeyDown(event: HostKeyEvent): boolean;
  /** The field's click handler, with the click in viewport coordinates: a `Focusable`'s `onPointerDown`, offset. */
  onPointerDown(event: HostPointerEvent): boolean;
  /** Ends editing when focus leaves: call it from the `Focusable`'s `onFocusChange`. */
  onFocusChange(focused: boolean): void;
}

// The clipboard a field uses where the platform has no text entry (and so no clipboard of its own).
let localClipboard = "";

const BLINK = 500;

/**
 * The state and behavior of a text field without any element: the value (controlled or not),
 * the selection, editing, keys, clicks, the platform's text entry, undo, and the caret and
 * selection geometry for a view to draw. `Input` is built on it; build your own field on it the
 * same way. Call it inside a component.
 */
export function createTextField(props: TextFieldProps, view: TextFieldView, options: { caretBlink?: Accessor<number | false | undefined> } = {}): TextField {
  const openTextInput = useTextInput();
  const say = useAnnounce();

  // The latest state, written at once: handlers read it right after writing it, which a signal
  // only allows after a flush. `own` mirrors it for the view.
  const initial = untrack(() => props.value ?? props.defaultValue ?? "");
  let model: TextEditState = { value: initial, selection: caret(initial.length) };
  const [own, setOwn] = createSignal(model);
  const [editing, setEditing] = createSignal(false);
  const [blink, setBlink] = createSignal(true);
  let editingNow = false;
  let handle: TextInputHandle | null = null;
  let goalX: number | null = null;
  const history = createHistory();

  const current = (): TextEditState => {
    const value = props.value ?? model.value;
    return { value, selection: clampSelection(value, model.selection) };
  };
  const value = () => props.value ?? own().value;
  const selection = () => clampSelection(value(), own().selection);

  const maskOf = (text: string) => view.maskChar().repeat(textLength(text));
  const display = () => (props.masked ? maskOf(value()) : value());
  /** A value index as an index into the display. */
  const toDisplay = (text: string, index: number) => (props.masked ? maskOf(text.slice(0, index)).length : index);
  const lines = createMemo(() => wrapLines(display(), view.measure, props.multiline ? view.width() : undefined));

  const sync = (state: TextEditState) => {
    const [start, end] = selectionRange(state.selection);
    handle?.update(state.value, start, end, { masked: !!props.masked });
  };

  // Caret blink: visible at once after every change, then on and off.
  let timer: ReturnType<typeof setInterval> | undefined;
  const restartBlink = () => {
    clearInterval(timer);
    timer = undefined;
    setBlink(true);
    const every = options.caretBlink?.() ?? BLINK;
    if (editingNow && every) timer = setInterval(() => setBlink((on) => !on), every);
  };
  onCleanup(() => {
    clearInterval(timer);
    handle?.close();
    handle = null;
  });

  /** Writes a state: the value goes out through onValueChange, the selection to the platform. */
  function commit(next: TextEditState, kind: string | null, fromPlatform = false) {
    const previous = current();
    if (kind && next.value !== previous.value) recordHistory(history, previous, kind, Date.now());
    model = next;
    setOwn(next);
    if (next.value !== previous.value) props.onValueChange?.(next.value, props.format ? unformatText(next.value, props.format) : next.value);
    if (!fromPlatform) sync(next);
    restartBlink();
  }

  /** An edit by the user: refused when read-only, then formatted and filtered. */
  function edit(next: TextEditState, kind: string, fromPlatform = false) {
    const previous = current();
    if (next.value === previous.value) return commit(next, null, fromPlatform);
    if (props.readOnly) return sync(previous);
    let out = next;
    if (props.format) out = applyFormat(previous, out, props.format);
    out = filterEdit(previous, out, { maxLength: props.maxLength, pattern: props.pattern, allow: props.allow, singleLine: !props.multiline });
    // The platform's text entry holds what was typed; put it back when the field changed it.
    const changed = out.value !== next.value || out.selection.focus !== next.selection.focus;
    commit(out, kind, fromPlatform && !changed);
  }

  function insert(text: string) {
    const cur = current();
    if (props.onPaste === undefined || text.length <= 1) return edit(editText(cur, { type: "insert", text }), "insert");
    if (props.onPaste(text) === true) return;
    edit(editText(cur, { type: "insert", text }), "paste");
  }

  function startEditing(selection?: TextSelection) {
    if (props.disabled) return;
    const cur = current();
    // Without a selection, editing starts with the caret at the end, and goes on where it was.
    model = { value: cur.value, selection: selection ? clampSelection(cur.value, selection) : editingNow ? cur.selection : caret(cur.value.length) };
    setOwn(model);
    if (editingNow) {
      sync(model);
      return restartBlink();
    }
    editingNow = true;
    setEditing(true);
    const [start, end] = selectionRange(model.selection);
    handle = openTextInput({
      value: cur.value,
      selectionStart: start,
      selectionEnd: end,
      masked: !!props.masked,
      multiline: !!props.multiline,
      readOnly: !!props.readOnly,
      inputMode: props.inputMode ?? formatInputMode(props.format),
      onInput(value, selectionStart, selectionEnd, composing) {
        const next = { value, selection: { anchor: selectionStart, focus: selectionEnd } };
        // An input method's text in progress is shown as it is; the filter runs on what it commits.
        if (composing) {
          model = next;
          setOwn(next);
          return;
        }
        edit(next, "insert", true);
      },
      onPaste(text) {
        if (props.readOnly) return true;
        return props.onPaste?.(text) === true;
      },
      onClose() {
        handle = null;
        stopEditing();
      },
    });
    restartBlink();
    say("Editing");
    props.onEditingChange?.(true);
  }

  function stopEditing() {
    if (!editingNow) return;
    editingNow = false;
    setEditing(false);
    goalX = null;
    const open = handle;
    handle = null;
    open?.close();
    restartBlink();
    props.onEditingChange?.(false);
  }

  /** The caret moved a line up or down, keeping its x across moves; false at the first or last line. */
  function moveLine(step: -1 | 1, extend: boolean): boolean {
    const cur = current();
    const all = lines();
    const d = toDisplay(cur.value, cur.selection.focus);
    const index = lineOf(all, d);
    const target = all[index + step];
    if (!target) return false;
    goalX ??= caretX(all[index]!, d, view.measure);
    const focus = indexAtX(target, goalX, view.measure);
    const keepGoal = goalX;
    commit({ value: cur.value, selection: extend ? { anchor: cur.selection.anchor, focus } : caret(focus) }, null);
    goalX = keepGoal;
    return true;
  }

  function onKeyDown(event: HostKeyEvent): boolean {
    if (props.disabled) return false;
    const action = textKeyAction(event, { multiline: props.multiline });
    if (!editingNow) {
      // Typing on a focused field starts editing it, as Enter does (Space stays a remote key).
      if (action?.type === "insert" && action.text !== " " && action.text !== "\n" && !props.readOnly) {
        startEditing();
        insert(action.text);
        return true;
      }
      return false;
    }
    if (!action) return false;
    const cur = current();
    const options = { masked: props.masked };
    if (action.type !== "lineUp" && action.type !== "lineDown") goalX = null;
    switch (action.type) {
      case "submit":
        props.onSubmit?.(cur.value);
        stopEditing();
        return true;
      case "cancel":
        if (props.clearOnEscape && cur.value && !props.readOnly) edit({ value: "", selection: caret(0) }, "delete");
        else stopEditing();
        return true;
      case "lineUp":
      case "lineDown":
        // One line: Up and Down are the remote's, to move focus on.
        return props.multiline ? moveLine(action.type === "lineUp" ? -1 : 1, action.extend) : false;
      case "undo":
      case "redo": {
        if (props.readOnly) return true;
        const to = action.type === "undo" ? undoHistory(history, cur) : redoHistory(history, cur);
        if (to) commit(to, null);
        return true;
      }
      case "copy":
      case "cut":
      case "paste": {
        // The platform's text entry has the selection and its own clipboard: leave the key to it.
        if (handle) return false;
        const [start, end] = selectionRange(cur.selection);
        if (action.type === "paste") {
          if (!props.readOnly && localClipboard) insert(localClipboard);
          return true;
        }
        // A hidden value never leaves the field.
        if (props.masked || start === end) return true;
        localClipboard = cur.value.slice(start, end);
        if (action.type === "cut") edit(editText(cur, { type: "deleteBackward", unit: "character" }), "delete");
        return true;
      }
      case "insert":
        if (action.text.length > 1) insert(action.text);
        else edit(editText(cur, action, options), action.text === "\n" || action.text === " " ? "other" : "insert");
        return true;
      case "deleteBackward":
      case "deleteForward":
        edit(editText(cur, action, options), "delete");
        return true;
      default:
        commit(editText(cur, action, options), null);
        return true;
    }
  }

  /** The value index under a point of the viewport (scrolled content). */
  function indexAt(x: number, y: number): number {
    const all = lines();
    const s = scroll();
    const row = Math.max(0, Math.min(all.length - 1, Math.floor((y + s.y) / view.lineHeight())));
    const d = indexAtX(all[row]!, x + s.x, view.measure);
    if (!props.masked) return d;
    // A display index back to a value index: one mask string per character.
    const text = value();
    const per = view.maskChar().length || 1;
    let chars = Math.round(d / per);
    let i = 0;
    for (const ch of text) {
      if (chars-- <= 0) break;
      i += ch.length;
    }
    return i;
  }

  function onPointerDown(event: HostPointerEvent): boolean {
    if (props.disabled) return false;
    const cur = current();
    const index = indexAt(event.x, event.y);
    let next: TextSelection;
    if (event.clicks >= 3 || (event.clicks === 2 && props.masked)) next = { anchor: 0, focus: cur.value.length };
    else if (event.clicks === 2) {
      const [start, end] = wordAt(cur.value, index);
      next = { anchor: start, focus: end };
    } else if (event.shift && editingNow) next = { anchor: cur.selection.anchor, focus: index };
    else next = caret(index);
    goalX = null;
    if (editingNow) commit({ value: cur.value, selection: next }, null);
    else startEditing(next);
    return true;
  }

  // The geometry the view draws.
  const caretRect = createMemo((): TextRect => {
    const all = lines();
    const d = toDisplay(value(), selection().focus);
    const row = lineOf(all, d);
    return { x: caretX(all[row]!, d, view.measure), y: row * view.lineHeight(), width: 0, height: view.lineHeight() };
  });

  const selectionRects = createMemo((): TextRect[] => {
    const [start, end] = selectionRange(selection());
    if (start === end) return [];
    const text = value();
    const from = toDisplay(text, start);
    const to = toDisplay(text, end);
    const lh = view.lineHeight();
    const rects: TextRect[] = [];
    lines().forEach((line, row) => {
      const a = Math.max(from, line.start);
      // A selection that runs on past the line's end shows a sliver for the line break.
      const pastEnd = to > line.end && row < lines().length - 1;
      const b = Math.min(to, line.end);
      if (a > b || (a === b && !pastEnd)) return;
      const x = caretX(line, a, view.measure);
      const width = caretX(line, b, view.measure) - x + (pastEnd ? view.measure(" ") : 0);
      rects.push({ x, y: row * lh, width, height: lh });
    });
    return rects;
  });

  const scroll = createMemo((previous?: { x: number; y: number }) => {
    const prev = previous ?? { x: 0, y: 0 };
    const c = caretRect();
    if (!editing()) return props.multiline ? { x: 0, y: prev.y } : { x: 0, y: 0 };
    const margin = view.margin?.() ?? 0;
    const width = view.width();
    if (!props.multiline) {
      const content = view.measure(lines()[0]?.text ?? "") + 2;
      return { x: scrollIntoView(prev.x, c.x, c.x + 2, width, content, margin), y: 0 };
    }
    const lh = view.lineHeight();
    const height = view.rows() * lh;
    return { x: 0, y: scrollIntoView(prev.y, c.y, c.y + lh, height, lines().length * lh) };
  });

  // A controlled value that changes from outside while editing reaches the platform's text entry.
  createEffect(
    () => props.value,
    (next) => {
      if (next !== undefined && handle) sync(current());
    },
  );

  return {
    value,
    selection,
    editing,
    display,
    lines,
    rows: view.rows,
    caret: caretRect,
    selectionRects,
    scroll,
    caretOn: () => editing() && blink(),
    startEditing,
    stopEditing,
    setValue(next) {
      edit({ value: next, selection: caret(next.length) }, "other");
    },
    select(next) {
      const cur = current();
      commit({ value: cur.value, selection: next ?? { anchor: 0, focus: cur.value.length } }, null);
    },
    onKeyDown,
    onPointerDown,
    onFocusChange(focused) {
      if (!focused) stopEditing();
    },
  };
}
