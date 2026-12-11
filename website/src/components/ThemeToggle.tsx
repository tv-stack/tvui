import { createSignal } from "solid-js";
import { Moon, Sun } from "lucide-static";

// Island: flips the `dark` class that the inline head script set before paint.
export default function ThemeToggle() {
  const [dark, setDark] = createSignal(document.documentElement.classList.contains("dark"));
  const toggle = () => {
    const next = !dark();
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };
  return (
    <button
      type="button"
      class="icon-button"
      aria-label={dark() ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={dark()}
      onClick={toggle}
      innerHTML={dark() ? Sun : Moon}
    />
  );
}
