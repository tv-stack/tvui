import { Button } from "@ui-sdk/solid/button";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ui-sdk/solid/menu";
import { Check, Languages } from "lucide-static";
import { For } from "solid-js";
import { rememberLocale } from "../../i18n/client";
import type { Locale } from "../../i18n";

export interface LanguageLink {
  locale: Locale;
  name: string;
  href: string;
}

// The header's language switcher: a ui-sdk Menu whose items are links to the same page in each
// language. Choosing one remembers it (see i18n/client.ts), so it wins over the browser's languages.
export default function LanguageMenu(props: { locale: Locale; label: string; languages: LanguageLink[] }) {
  return (
    <Menu>
      <MenuTrigger
        render={(p) => (
          <Button {...p} class="lang-button" aria-label={props.label} title={props.label}>
            <span class="icon" aria-hidden="true" innerHTML={Languages} />
            <span class="lang-button__code">{props.locale.toUpperCase()}</span>
          </Button>
        )}
      />
      <MenuContent class="lang-menu" side="bottom" align="end" sideOffset={6}>
        <For each={props.languages}>
          {(lang) => (
            <MenuItem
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
              <span class="icon lang-menu__check" aria-hidden="true" innerHTML={lang.locale === props.locale ? Check : ""} />
            </MenuItem>
          )}
        </For>
      </MenuContent>
    </Menu>
  );
}
