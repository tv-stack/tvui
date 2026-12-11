// The commands of a text field's edit menu (a right click's, a touch selection's), and which of
// them apply. Pure: an opt-in module, `@tvui-kit/core/edit-commands`.
import { caret, selectionRange, type TextSelection } from "../text";

export type EditCommand = "cut" | "copy" | "paste" | "selectAll";

/** What decides the commands: the value, the selection, and what the field refuses. */
export interface EditCommandState {
  value: string;
  selection: TextSelection;
  /** Refuses edits: no Cut, no Paste. */
  readOnly?: boolean;
  /** A password: its text never leaves the field, so no Cut and no Copy. */
  masked?: boolean;
}

/** The built-in commands' labels, in English. */
export const EDIT_COMMAND_LABELS: Readonly<Record<EditCommand, string>> = { cut: "Cut", copy: "Copy", paste: "Paste", selectAll: "Select all" };

/**
 * The commands that apply now, in menu order: Cut and Copy need a selection (and a field that lets
 * its text out), Cut and Paste a field that takes edits, Select All a value that is not all
 * selected already.
 */
export function editCommands(state: EditCommandState): EditCommand[] {
  const [start, end] = selectionRange(state.selection);
  const selected = start !== end;
  const out: EditCommand[] = [];
  if (selected && !state.masked && !state.readOnly) out.push("cut");
  if (selected && !state.masked) out.push("copy");
  if (!state.readOnly) out.push("paste");
  if (state.value !== "" && (start !== 0 || end !== state.value.length)) out.push("selectAll");
  return out;
}

/**
 * Where a right click at `index` leaves the selection: kept when it lands inside a selection (its
 * edges included), else a caret at `index`. `inSelection` says which.
 */
export function contextSelection(selection: TextSelection, index: number): { selection: TextSelection; inSelection: boolean } {
  const [start, end] = selectionRange(selection);
  const inSelection = start !== end && index >= start && index <= end;
  return { selection: inSelection ? selection : caret(index), inSelection };
}
