import * as stylex from "@stylexjs/stylex";
import { codeBlock as styles } from "../../styles/widgets";
import { render } from "@solidjs/web";
import { Button } from "@ui-sdk/solid/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/solid/tooltip";
import { Check, Copy } from "lucide-static";
import { createSignal } from "solid-js";
import { pageLocale, useT } from "../../i18n";
import { cx } from "../../styles/site";
import { buttons } from "./buttons";
import { icon } from "./icon";


// Code block chrome: each highlighted block gets a frame and a ui-sdk copy button, whose
// tooltip names it and turns into "Copied".
function CopyButton(props: { code: () => string }) {
  const t = useT(pageLocale());
  const [copied, setCopied] = createSignal(false);
  return (
    <Tooltip closeOnPress={false} onOpenChangeComplete={(open) => !open && setCopied(false)}>
      <TooltipTrigger
        render={(p) => (
          <Button
            {...p}
            class={cx(buttons.icon, styles.copy, copied() && styles.copied)}
            onClick={async () => {
              await navigator.clipboard?.writeText(props.code()).catch(() => {});
              setCopied(true);
            }}
          >
            <span class={cx(buttons.glyph)} aria-hidden="true" innerHTML={icon(copied() ? Check : Copy)} />
          </Button>
        )}
      />
      <TooltipContent class={cx(buttons.tooltip)} side="left" sideOffset={6}>
        {copied() ? t("code.copied") : t("code.copy")}
      </TooltipContent>
    </Tooltip>
  );
}

const frameClass = cx(stylex.defaultMarker(), styles.frame);

export function mountCodeBlocks(root: ParentNode = document) {
  for (const pre of root.querySelectorAll<HTMLPreElement>("pre.astro-code")) {
    if (pre.parentElement?.dataset.codeBlock !== undefined) continue;
    const frame = document.createElement("div");
    frame.className = frameClass;
    frame.dataset.codeBlock = "";
    pre.replaceWith(frame);
    frame.append(pre);
    render(() => <CopyButton code={() => pre.textContent ?? ""} />, frame);
  }
}
