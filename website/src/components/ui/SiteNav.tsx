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

interface Props {
  home: string;
  logo: string;
  links: { text: string; href: string; current: boolean }[];
}

// The top bar: brand, the three sections, and the theme button. Preferences keeps
// data-color-scheme on <html> in step with the choice.
export default function SiteNav(props: Props) {
  return (
    <Preferences preferences={[colorScheme]}>
      <div class="nav__inner">
        <a class="nav__brand" href={props.home}>
          <span class="nav__logo" aria-hidden="true" innerHTML={props.logo} />
          tvui-kit
        </a>
        <Separator class="nav__divider" orientation="vertical" decorative />
        <NavigationMenu class="nav__links" aria-label="Main">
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
          <ThemeButton />
        </div>
      </div>
    </Preferences>
  );
}
