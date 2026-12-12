// A select menu's search field, from the base Input. Opt-in: a select without search does not
// carry the text field.
import type { Element } from "solid-js";
import { Input, type InputProps } from "../../input/Input";
import type { TextFieldExtension } from "../../input/createTextField";
import type { SelectSearch, SelectSearchProps } from "../Select";

/** Props passed on to the search field's Input (its look, `inputMode`, …). */
export type SelectSearchOptions = Partial<Omit<InputProps, "value" | "onValueChange" | "width" | "height" | "extensions">>;

/** The menu's keys run before the field's own: Back closes the menu while the field is not editing. */
export const menuKeys =
  (props: SelectSearchProps): TextFieldExtension =>
  (field) => {
    const own = field.onKeyDown;
    field.onKeyDown = (event) => props.onKey(event, field.editing()) || own(event);
  };

/**
 * A search field for a select's menu: `<Select search={selectSearch()} />`. The remote reaches it
 * with Up from the first option and edits with OK; letters typed on an option go to it too.
 */
export function selectSearch(options: SelectSearchOptions = {}): SelectSearch {
  return (props: SelectSearchProps): Element => (
    <Input
      fontFamily={props.look.fontFamily}
      fontSize={props.look.fontSize ?? 26}
      textColor={props.look.textColor ?? "#fafafaff"}
      placeholderColor={props.look.mutedColor ?? "#a3a3a3ff"}
      caretColor={props.look.focusColor ?? "#3b82f6ff"}
      padding={[0, props.look.itemPadding ?? 20]}
      style={{
        radius: Math.max(0, (props.look.radius ?? 12) - 4),
        color: "#171717ff",
        $focus: { border: { width: 3, color: props.look.focusColor ?? "#3b82f6ff" } },
      }}
      label="Search"
      {...options}
      value={props.value}
      onValueChange={(v) => props.onValueChange(v)}
      placeholder={(options.placeholder as string | undefined) ?? props.placeholder}
      width={props.width}
      height={props.height}
      extensions={[menuKeys(props)]}
    />
  );
}
