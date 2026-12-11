import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@ui-sdk/solid/navigation-menu";
import { Preferences } from "@ui-sdk/solid/preferences";
import { Separator } from "@ui-sdk/solid/separator";
import { For } from "solid-js";
import { colorScheme } from "./color-scheme";
import ThemeButton from "./ThemeButton";
import LanguageMenu, { type LanguageLink } from "./LanguageMenu";
import { useT, type Locale } from "../../i18n";

interface Props {
  home: string;
  logo: string;
  links: { text: string; href: string; current: boolean }[];
  locale: Locale;
  languages: LanguageLink[];
}

// The top bar: brand, the three sections, the language switcher and the theme button. Its text
// comes from i18next in the page's language, on the server and when the island hydrates.
// Preferences keeps data-color-scheme on <html> in step with the theme choice.
export default function SiteNav(props: Props) {
  const t = useT(props.locale);
  return (
    <Preferences preferences={[colorScheme]}>
      <div class="nav__inner">
        <a class="nav__brand" href={props.home} aria-label={t("nav.home")}>
          <span class="nav__logo" aria-hidden="true" innerHTML={props.logo} />
          tvui-kit
        </a>
        <Separator class="nav__divider" orientation="vertical" decorative />
        <NavigationMenu class="nav__links" aria-label={t("nav.main")}>
          <NavigationMenuList>
            <For each={props.links}>
              {(link) => (
                <NavigationMenuItem>
                  <NavigationMenuLink href={link.href} current={link.current}>
                    {link.text}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              )}
            </For>
          </NavigationMenuList>
        </NavigationMenu>
        <div class="nav__actions">
          <LanguageMenu locale={props.locale} label={t("language.change")} languages={props.languages} />
          <ThemeButton toLight={t("theme.toLight")} toDark={t("theme.toDark")} />
        </div>
      </div>
    </Preferences>
  );
}
