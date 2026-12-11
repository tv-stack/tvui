import * as stylex from "@stylexjs/stylex";
import { Button } from "@ui-sdk/solid/button";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@ui-sdk/solid/drawer";
import { Menu, X } from "lucide-static";
import { Show, createSignal } from "solid-js";
import SideNav, { type SideNavItem } from "./SideNav";
import { buttons } from "./buttons";
import { icon } from "./icon";
import { colors, layout } from "../../styles/tokens.stylex";
import { cx, text } from "../../styles/site";

/** A doc page's own navigation: its section's pages and its table of contents. */
export interface PageMenu {
  section: { label: string; name: string; items: SideNavItem[] };
  toc: SideNavItem[];
}

interface Props {
  /** The site's sections (Docs, Base, Components), the current one marked. */
  sections: SideNavItem[];
  page?: PageMenu;
  labels: { open: string; close: string; title: string; sections: string; toc: string };
  /** Where the Menu button shows (the header hides it on wide screens). */
  triggerClass: string;
}

const styles = stylex.create({
  // A full-height sheet from the left edge; ui-sdk positions and slides it.
  sheet: {
    width: "min(20rem, 85vw)",
    height: "100dvh",
    maxHeight: "none",
    padding: 0,
    gap: 0,
    borderWidth: 0,
    borderRightWidth: 1,
    borderRightStyle: "solid",
    borderRightColor: colors.border,
    backgroundColor: colors.canvas,
    boxShadow: "none",
  },
  head: {
    flexShrink: 0,
    height: layout.navHeight,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "1rem",
    paddingInline: layout.gutter,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: colors.border,
  },
  title: { fontSize: 15, fontWeight: 600, letterSpacing: "-0.01em" },
  body: {
    flexGrow: 1,
    minHeight: 0,
    overflowY: "auto",
    overscrollBehavior: "contain",
    display: "flex",
    flexDirection: "column",
    gap: "2rem",
    paddingBlock: "1.5rem",
    paddingInline: layout.gutter,
    scrollbarWidth: "thin",
  },
  label: { marginBottom: "0.625rem" },
});

// The header's Menu button and the drawer it opens on narrow screens, where the sidebar and the
// table of contents are hidden: the site's sections, the page's section and its headings. A modal
// ui-sdk Drawer from the left: it traps focus, locks the page's scroll, closes on Escape and on the
// backdrop and gives focus back to the button; with reduced motion it fades instead of sliding.
export default function MenuDrawer(props: Props) {
  const [open, setOpen] = createSignal(false);
  // A heading link waits for the drawer to close, so the page is scrollable again when it jumps.
  let hash: string | undefined;
  const follow = (event: MouseEvent, item: SideNavItem) => {
    if (item.href.startsWith("#")) {
      event.preventDefault();
      hash = item.href;
    }
    setOpen(false);
  };
  const jump = () => {
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target && hash) {
      if (location.hash === hash) target.scrollIntoView();
      else location.hash = hash;
    }
    hash = undefined;
  };
  return (
    <Drawer
      side="left"
      open={open()}
      onOpenChange={(next: boolean) => setOpen(next)}
      onOpenChangeComplete={(next: boolean) => !next && jump()}
    >
      <DrawerTrigger
        render={(p) => (
          <Button {...p} class={cx(buttons.icon) + " " + props.triggerClass} aria-label={props.labels.open}>
            <span class={cx(buttons.glyph)} aria-hidden="true" innerHTML={icon(Menu)} />
          </Button>
        )}
      />
      <DrawerBackdrop />
      <DrawerContent class={cx(styles.sheet)}>
        <div class={cx(styles.head)}>
          <DrawerTitle class={cx(styles.title)}>{props.labels.title}</DrawerTitle>
          <DrawerClose
            render={(p) => (
              <Button {...p} class={cx(buttons.icon)} aria-label={props.labels.close}>
                <span class={cx(buttons.glyph)} aria-hidden="true" innerHTML={icon(X)} />
              </Button>
            )}
          />
        </div>
        <div class={cx(styles.body)}>
          <SideNav label={props.labels.sections} items={props.sections} onNavigate={follow} />
          <Show when={props.page}>
            <div>
              <div class={cx(text.kicker, styles.label)}>{props.page!.section.label}</div>
              <SideNav label={props.page!.section.name} items={props.page!.section.items} onNavigate={follow} />
            </div>
            <Show when={props.page!.toc.length > 0}>
              <div>
                <div class={cx(text.kicker, styles.label)}>{props.labels.toc}</div>
                <SideNav label={props.labels.toc} items={props.page!.toc} toc onNavigate={follow} />
              </div>
            </Show>
          </Show>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
