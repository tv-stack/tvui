import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@ui-sdk/solid/navigation-menu";
import { For } from "solid-js";

export interface SideNavItem {
  text: string;
  href: string;
  current?: boolean;
  badge?: string;
  depth?: number;
}

// A section's sidebar and a page's table of contents: a vertical ui-sdk NavigationMenu,
// so Up and Down move between the links and the current page is marked.
export default function SideNav(props: { label: string; items: SideNavItem[] }) {
  return (
    <NavigationMenu class="side-nav" aria-label={props.label} orientation="vertical">
      <NavigationMenuList>
        <For each={props.items}>
          {(item) => (
            <NavigationMenuItem class={item.depth ? `toc__d${item.depth}` : undefined}>
              <NavigationMenuLink href={item.href} current={item.current}>
                {item.text}
                {item.badge && <span class="badge">{item.badge}</span>}
              </NavigationMenuLink>
            </NavigationMenuItem>
          )}
        </For>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
