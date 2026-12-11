import { render } from "@solidjs/web";
import { Button } from "@ui-sdk/solid/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/solid/tooltip";
import { Check, Copy } from "lucide-static";
import { createSignal } from "solid-js";
import { pageLocale, useT } from "../../i18n";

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
            class="icon-button code-block__copy"
            data-copied={copied() || undefined}
            onClick={async () => {
              await navigator.clipboard?.writeText(props.code()).catch(() => {});
              setCopied(true);
            }}
          >
            <span class="icon" aria-hidden="true" innerHTML={copied() ? Check : Copy} />
          </Button>
        )}
      />
      <TooltipContent class="tooltip" side="left" sideOffset={6}>
        {copied() ? t("code.copied") : t("code.copy")}
      </TooltipContent>
    </Tooltip>
  );
}

export function mountCodeBlocks(root: ParentNode = document) {
  for (const pre of root.querySelectorAll<HTMLPreElement>("pre.astro-code")) {
    if (pre.parentElement?.classList.contains("code-block")) continue;
    const frame = document.createElement("div");
    frame.className = "code-block";
    pre.replaceWith(frame);
    frame.append(pre);
    render(() => <CopyButton code={() => pre.textContent ?? ""} />, frame);
  }
}
