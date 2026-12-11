import * as stylex from "@stylexjs/stylex";
import { Button } from "@ui-sdk/solid/button";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ui-sdk/solid/menu";
import { Check, Languages } from "lucide-static";
import { For, createSignal } from "solid-js";
import { rememberLocale } from "../../i18n/client";
import type { Locale } from "../../i18n";
import { colors, fonts } from "../../styles/tokens.stylex";
import { cx } from "../../styles/site";
import { buttons } from "./buttons";
import { icon } from "./icon";

export interface LanguageLink {
  locale: Locale;
  name: string;
  href: string;
}

const styles = stylex.create({
  // Outlined like the theme button, with the language code.
  trigger: {
    gap: "0.375rem",
    paddingInline: "0.5rem",
    borderColor: colors.foreground,
    backgroundColor: { default: "transparent", ":hover": colors.muted },
    fontFamily: fonts.mono,
    fontSize: 12,
    fontWeight: 400,
    lineHeight: "normal",
    letterSpacing: "0.06em",
  },
  open: { backgroundColor: colors.muted },
  menu: { minWidth: "10rem", fontFamily: fonts.sans },
  item: { justifyContent: "space-between", gap: "1rem", textDecoration: "none", color: "inherit" },
});

// The header's language switcher: a ui-sdk Menu whose items are links to the same page in each
// language. Choosing one remembers it (see i18n/client.ts), so it wins over the browser's languages.
export default function LanguageMenu(props: { locale: Locale; label: string; languages: LanguageLink[] }) {
  const [open, setOpen] = createSignal(false);
  return (
    <Menu onOpenChange={(next: boolean) => setOpen(next)}>
      <MenuTrigger
        render={(p) => (
          <Button {...p} class={cx(styles.trigger, open() && styles.open)} aria-label={props.label} title={props.label}>
            <span class={cx(buttons.glyph)} aria-hidden="true" innerHTML={icon(Languages)} />
            <span>{props.locale.toUpperCase()}</span>
          </Button>
        )}
      />
      <MenuContent class={cx(styles.menu)} side="bottom" align="end" sideOffset={6}>
        <For each={props.languages}>
          {(lang) => (
            <MenuItem
              class={cx(styles.item)}
              value={lang.locale}
              label={lang.name}
              onSelect={() => rememberLocale(lang.locale)}
              render={(p) => (
                <a
                  {...p}
                  href={lang.href}
                  hreflang={lang.locale}
                  lang={lang.locale}
                  aria-current={lang.locale === props.locale ? "page" : undefined}
                  onAuxClick={() => rememberLocale(lang.locale)}
                />
              )}
            >
              {lang.name}
              <span class={cx(buttons.glyph)} aria-hidden="true" innerHTML={lang.locale === props.locale ? icon(Check) : ""} />
            </MenuItem>
          )}
        </For>
      </MenuContent>
    </Menu>
  );
}
