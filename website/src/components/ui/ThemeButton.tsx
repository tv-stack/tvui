import { Button } from "@ui-sdk/solid/button";
import { usePreference } from "@ui-sdk/solid/preferences";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/solid/tooltip";
import { Moon, Sun } from "lucide-static";
import { colorScheme } from "./color-scheme";

// The header's sun / moon button. It flips what is on screen; when that lands back on what the
// device uses, the choice goes back to "system", so the site follows the device again. The
// tooltip is the button's name.
export default function ThemeButton(props: { toLight: string; toDark: string }) {
  const state = usePreference(colorScheme);
  const dark = () => state().resolved === "dark";
  const toggle = (event: MouseEvent) => {
    const next = dark() ? "light" : "dark";
    colorScheme.set(next === state().system ? "system" : next, { reason: "press", event });
  };
  const label = () => (dark() ? props.toLight : props.toDark);
  return (
    <Tooltip>
      <TooltipTrigger
        render={(props) => (
          <Button {...props} class="icon-button" onClick={toggle}>
            <span class="icon" aria-hidden="true" innerHTML={dark() ? Sun : Moon} />
          </Button>
        )}
      />
      <TooltipContent class="tooltip" side="bottom" sideOffset={6}>
        {label()}
      </TooltipContent>
    </Tooltip>
  );
}
