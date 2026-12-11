import { Keyboard, Moon, Sun } from "lucide-static";

// <tv-preview name="component/button/variants">: a 16:9 frame running that live preview (src/previews)
// in its own page, so each has its own renderer and focus, plus a theme switch.
//
// Each running preview holds a WebGL context and browsers keep only a few per tab (16 in Chrome).
// So a frame loads its page when it nears the viewport and unloads it (about:blank, which frees
// the context) when it leaves. The stage is drawn at the frame's size, so a new width reloads it.
const near = new IntersectionObserver(
  (entries) => entries.forEach((e) => (e.target as TvPreview).visible(e.isIntersecting)),
  { rootMargin: "200px 0px" },
);

class TvPreview extends HTMLElement {
  private theme = document.documentElement.classList.contains("dark") ? "dark" : "light";
  private shown = false;
  private width = 0;
  private frame!: HTMLIFrameElement;

  connectedCallback() {
    const name = this.getAttribute("name") ?? "";
    this.innerHTML = `<iframe title="Live preview: ${name}"></iframe>
      <div class="tv-preview__bar">
        <span class="tv-preview__hint">${Keyboard}Use the mouse, or click and then the arrow keys and Enter</span>
        <button type="button" class="icon-button"></button>
      </div>`;
    this.frame = this.querySelector("iframe")!;
    const button = this.querySelector("button")!;
    const label = () => {
      button.innerHTML = this.theme === "dark" ? Sun : Moon;
      button.ariaLabel = this.theme === "dark" ? "Show the preview in lightTheme" : "Show the preview in darkTheme";
    };
    button.onclick = () => {
      this.theme = this.theme === "dark" ? "light" : "dark";
      label();
      this.load();
    };
    label();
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

  private load() {
    const name = encodeURIComponent(this.getAttribute("name") ?? "");
    this.width = this.frame.clientWidth;
    this.frame.src = this.shown
      ? `${import.meta.env.BASE_URL.replace(/\/$/, "")}/preview?id=${name}&theme=${this.theme}`
      : "about:blank";
  }
}

customElements.define("tv-preview", TvPreview);
