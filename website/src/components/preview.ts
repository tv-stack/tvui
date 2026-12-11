import { Keyboard, Moon, Sun } from "lucide-static";

// <tv-preview name="component/button/variants">: a 16:9 frame running that live preview
// (src/previews) in its own page, so each has its own renderer and focus, plus a theme switch.
class TvPreview extends HTMLElement {
  connectedCallback() {
    const name = this.getAttribute("name") ?? "";
    let theme = document.documentElement.classList.contains("dark") ? "dark" : "light";
    this.innerHTML = `<div class="tv-preview__screen"><iframe title="Live preview: ${name}" loading="lazy"></iframe></div>
      <div class="tv-preview__bar">
        <span class="tv-preview__hint">${Keyboard}Use the mouse, or click and then the arrow keys and Enter</span>
        <button type="button" class="icon-button"></button>
      </div>`;
    const frame = this.querySelector("iframe")!;
    const screen = this.querySelector<HTMLElement>(".tv-preview__screen")!;
    // The iframe is the 1080p stage at 1:1; scale it down to the frame's width.
    new ResizeObserver(() => screen.style.setProperty("--scale", String(screen.clientWidth / 1920))).observe(screen);
    const button = this.querySelector("button")!;
    const show = () => {
      frame.src = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/preview?id=${encodeURIComponent(name)}&theme=${theme}`;
      button.innerHTML = theme === "dark" ? Sun : Moon;
      button.ariaLabel = theme === "dark" ? "Show the preview in lightTheme" : "Show the preview in darkTheme";
    };
    button.onclick = () => {
      theme = theme === "dark" ? "light" : "dark";
      show();
    };
    show();
  }
}

customElements.define("tv-preview", TvPreview);
