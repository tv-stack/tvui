import { render } from "@solidjs/web";
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from "@ui-sdk/solid/segmented-control";
import { Keyboard } from "lucide-static";
import { createSignal } from "solid-js";
import { shownScheme } from "./ui/color-scheme";
import { pageLocale, useT } from "../i18n";

// The bar's text is in the page's language (<html lang>), from i18next.
const t = useT(pageLocale());

// <tv-preview name="component/button/variants">: a 16:9 frame running that live preview (src/previews)
// in its own page, so each has its own renderer and focus, and a bar with a hint and a theme switch
// (a ui-sdk SegmentedControl).
//
// Each running preview holds a WebGL context and browsers keep only a few per tab (16 in Chrome).
// So a frame loads its page when it nears the viewport and unloads it (about:blank, which frees
// the context) when it leaves. The stage is drawn at the frame's size, so a new width reloads it.
const near = new IntersectionObserver(
  (entries) => entries.forEach((e) => (e.target as TvPreview).visible(e.isIntersecting)),
  { rootMargin: "200px 0px" },
);

type Theme = "dark" | "light";

function PreviewBar(props: { theme: () => Theme; setTheme: (theme: Theme) => void }) {
  return (
    <div class="tv-preview__bar">
      <span class="tv-preview__hint">
        <span class="icon" aria-hidden="true" innerHTML={Keyboard} />
        {t("preview.hint")}
      </span>
      <SegmentedControl
        aria-label={t("preview.theme")}
        value={props.theme()}
        onValueChange={(value) => value && props.setTheme(value as Theme)}
      >
        <SegmentedControlIndicator />
        <SegmentedControlItem value="dark">darkTheme</SegmentedControlItem>
        <SegmentedControlItem value="light">lightTheme</SegmentedControlItem>
      </SegmentedControl>
    </div>
  );
}

class TvPreview extends HTMLElement {
  private theme = createSignal<Theme>(shownScheme());
  private shown = false;
  private width = 0;
  private frame!: HTMLIFrameElement;

  connectedCallback() {
    const name = this.getAttribute("name") ?? "";
    const [theme, setTheme] = this.theme;
    this.frame = document.createElement("iframe");
    this.frame.title = t("preview.frame", { name });
    this.replaceChildren(this.frame);
    render(
      () => (
        <PreviewBar
          theme={theme}
          setTheme={(next) => {
            setTheme(next);
            this.load(next);
          }}
        />
      ),
      this,
    );
    let resize: ReturnType<typeof setTimeout> | undefined;
    new ResizeObserver(() => {
      clearTimeout(resize);
      resize = setTimeout(() => this.frame.clientWidth !== this.width && this.load(), 200);
    }).observe(this.frame);
    near.observe(this);
  }

  visible(shown: boolean) {
    this.shown = shown;
    this.load();
  }

  private load(theme = this.theme[0]()) {
    const name = encodeURIComponent(this.getAttribute("name") ?? "");
    this.width = this.frame.clientWidth;
    this.frame.src = this.shown
      ? `${import.meta.env.BASE_URL.replace(/\/$/, "")}/preview?id=${name}&theme=${theme}`
      : "about:blank";
  }
}

customElements.define("tv-preview", TvPreview);
