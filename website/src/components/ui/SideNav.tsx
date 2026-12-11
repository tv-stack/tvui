import * as stylex from "@stylexjs/stylex";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@ui-sdk/solid/navigation-menu";
import { For } from "solid-js";
import { colors } from "../../styles/tokens.stylex";
import { cx, text } from "../../styles/site";

export interface SideNavItem {
  text: string;
  href: string;
  current?: boolean;
  badge?: string;
  depth?: number;
}

const styles = stylex.create({
  list: { display: "flex", flexDirection: "column", margin: 0, padding: 0, listStyle: "none" },
  // The table of contents: a rail on the left.
  rail: { borderLeftWidth: 1, borderLeftStyle: "solid", borderLeftColor: colors.border },
  link: {
    display: "flex",
    justifyContent: "space-between",
    width: "100%",
    height: "auto",
    padding: "4px 0",
    backgroundColor: { default: "transparent", ":hover": "transparent" },
    boxShadow: "none",
    color: { default: colors.subtle, ":hover": colors.foreground },
    fontSize: 14,
    fontWeight: 400,
    lineHeight: "20px",
    whiteSpace: "normal",
  },
  current: { color: colors.foreground, fontWeight: 500 },
  toc: { padding: "3px 0 3px 12px", fontSize: 13 },
  // The h3s, indented.
  tocDeep: { paddingLeft: 24 },
});

// A section's sidebar and a page's table of contents: a vertical ui-sdk NavigationMenu,
// so Up and Down move between the links and the current page is marked.
export default function SideNav(props: {
  label: string;
  items: SideNavItem[];
  toc?: boolean;
  /** Runs when a link is followed (the menu drawer closes). */
  onNavigate?: (event: MouseEvent, item: SideNavItem) => void;
}) {
  return (
    <NavigationMenu aria-label={props.label} orientation="vertical">
      <NavigationMenuList class={cx(styles.list, props.toc && styles.rail)}>
        <For each={props.items}>
          {(item) => (
            <NavigationMenuItem>
              <NavigationMenuLink
                class={cx(
                  styles.link,
                  item.current && styles.current,
                  props.toc && styles.toc,
                  props.toc && item.depth === 3 && styles.tocDeep,
                )}
                href={item.href}
                current={item.current}
                onClick={props.onNavigate && ((event: MouseEvent) => props.onNavigate!(event, item))}
              >
                {item.text}
                {item.badge && <span class={cx(text.badge)}>{item.badge}</span>}
              </NavigationMenuLink>
            </NavigationMenuItem>
          )}
        </For>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
