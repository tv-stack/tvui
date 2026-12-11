import * as stylex from "@stylexjs/stylex";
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
import MenuDrawer, { type PageMenu } from "./MenuDrawer";
import { icon } from "./icon";
import { useT, type Locale } from "../../i18n";
import { breakpoints, colors, layout } from "../../styles/tokens.stylex";
import { cx } from "../../styles/site";

interface Props {
  home: string;
  logo: string;
  links: { text: string; href: string; current: boolean }[];
  locale: Locale;
  languages: LanguageLink[];
  /** A doc page's sidebar and table of contents, for the menu drawer. */
  menu?: PageMenu;
}

const styles = stylex.create({
  inner: {
    maxWidth: layout.maxWidth,
    height: "100%",
    marginInline: "auto",
    paddingBlock: 0,
    paddingInline: layout.gutter,
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    fontWeight: 600,
    fontSize: 15,
    textDecoration: "none",
    letterSpacing: "-0.01em",
  },
  logo: { display: "inline-flex", color: colors.blue },
  divider: {
    alignSelf: "center",
    height: "1.25rem",
    minHeight: 0,
    display: { default: null, [breakpoints.mobile]: "none" },
  },
  list: { display: "flex", gap: "1.5rem", margin: 0, padding: 0, listStyle: "none" },
  // On a phone the sections move into the menu drawer.
  sections: { display: { default: null, [breakpoints.mobile]: "none" } },
  link: {
    height: "2rem",
    padding: 0,
    backgroundColor: { default: "transparent", ":hover": "transparent" },
    boxShadow: "none",
    color: { default: colors.subtle, ":hover": colors.foreground },
    fontSize: 14,
    fontWeight: 400,
  },
  current: { color: colors.foreground },
  brandText: { whiteSpace: "nowrap" },
  actions: { marginLeft: "auto", display: "flex", flexShrink: 0, gap: "0.5rem" },
  // The Menu button shows where the drawer has something the page hides: below the tablet
  // breakpoint on a doc page (no table of contents), on a phone elsewhere (no section links).
  menuOnDoc: { display: { default: "none", [breakpoints.tablet]: "inline-flex" } },
  menuElsewhere: { display: { default: "none", [breakpoints.mobile]: "inline-flex" } },
});

// The top bar: brand, the three sections, the language switcher, the theme button and, on narrow
// screens, the Menu button with its drawer (MenuDrawer). Its text
// comes from i18next in the page's language, on the server and when the island hydrates.
// Preferences keeps data-color-scheme on <html> in step with the theme choice.
export default function SiteNav(props: Props) {
  const t = useT(props.locale);
  return (
    <Preferences preferences={[colorScheme]}>
      <div class={cx(styles.inner)}>
        <a class={cx(styles.brand)} href={props.home} aria-label={t("nav.home")}>
          <span class={cx(styles.logo)} aria-hidden="true" innerHTML={icon(props.logo, 22)} />
          <span class={cx(styles.brandText)}>tvui-kit</span>
        </a>
        <Separator class={cx(styles.divider)} orientation="vertical" decorative />
        <NavigationMenu class={cx(styles.sections)} aria-label={t("nav.main")}>
          <NavigationMenuList class={cx(styles.list)}>
            <For each={props.links}>
              {(link) => (
                <NavigationMenuItem>
                  <NavigationMenuLink class={cx(styles.link, link.current && styles.current)} href={link.href} current={link.current}>
                    {link.text}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              )}
            </For>
          </NavigationMenuList>
        </NavigationMenu>
        <div class={cx(styles.actions)}>
          <LanguageMenu locale={props.locale} label={t("language.change")} languages={props.languages} />
          <ThemeButton toLight={t("theme.toLight")} toDark={t("theme.toDark")} />
          <MenuDrawer
            sections={props.links}
            page={props.menu}
            labels={{
              open: t("menu.open"),
              close: t("menu.close"),
              title: t("menu.title"),
              sections: t("nav.main"),
              toc: t("toc.title"),
            }}
            triggerClass={cx(props.menu ? styles.menuOnDoc : styles.menuElsewhere)}
          />
        </div>
      </div>
    </Preferences>
  );
}
