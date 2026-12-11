// A select menu's search field, from the styled Input. Opt-in: a select without search does not
// carry the text field.
import type { Element } from "solid-js";
import { menuKeys } from "@tvui-kit/base/select/search";
import type { SelectSearch, SelectSearchProps } from "@tvui-kit/base";
import { Input, type InputProps } from "../../input/Input";
import { useTheme } from "../../theme";

/** Props passed on to the search field's Input (`prefix`, `inputMode`, …). */
export type SelectSearchOptions = Partial<Omit<InputProps, "value" | "onValueChange" | "width" | "extensions" | "size">>;

/**
 * A search field for a select's menu, in the theme's look: `<Select search={selectSearch()} />`.
 * The remote reaches it with Up from the first option and edits with OK; letters typed on an
 * option go to it too.
 */
export function selectSearch(options: SelectSearchOptions = {}): SelectSearch {
  return (props: SelectSearchProps): Element => {
    const theme = useTheme();
    // The menu's type size: the field matches it.
    const size = (["sm", "md", "lg"] as const).find((s) => theme.typography[s].fontSize === props.look.fontSize) ?? "md";
    return (
      <Input
        // No label: it would draw above the field, in the menu. The placeholder says what it is.
        {...options}
        size={size}
        value={props.value}
        onValueChange={(v) => props.onValueChange(v)}
        placeholder={(options.placeholder as string | undefined) ?? props.placeholder}
        width={props.width}
        extensions={[menuKeys(props)]}
      />
    );
  };
}
