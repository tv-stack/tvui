// Live versions of the examples on docs/base/sheet.
import { Button, List, Sheet, Text, useOverlay, type SheetProps } from "@tvui-kit/base";
import { useLook, usePalette, type Palette } from "./look";
import { useOverlayKit } from "./overlay-kit";

function Close() {
  const sheet = useOverlay();
  const p = usePalette();
  const look = useLook(p);
  const { label } = useOverlayKit(p);
  return (
    <Button label="Close" onPress={() => sheet.close()} width={240} height={64} style={look}>
      <Text {...label}>Close</Text>
    </Button>
  );
}

const content = (p: Palette) => ({ color: p.panel, padding: 40, direction: "column", gap: 24 }) as const;

export const usage = () => {
  const p = usePalette();
  const look = useLook(p);
  const { body, heading, label } = useOverlayKit(p);
  return (
    <Sheet
      title="Settings"
      {...content(p)}
      motion={{ duration: 250 }}
      trigger={(sheet) => (
        <Button autofocus label="Settings" onPress={sheet.open} width={240} height={64} style={look}>
          <Text {...label}>Settings</Text>
        </Button>
      )}
    >
      <Text {...heading}>Settings</Text>
      <Text {...body} width={560}>
        It slides in from the right, over the whole height of the stage.
      </Text>
      <Close />
    </Sheet>
  );
};

export const sides = () => {
  const p = usePalette();
  const look = useLook(p);
  const { body, label } = useOverlayKit(p);
  return (
    <List gap={24} autofocus>
      {(["left", "right", "top", "bottom"] as SheetProps["side"][]).map((side) => (
        <Sheet
          side={side}
          size={side === "top" || side === "bottom" ? 320 : 560}
          {...content(p)}
          motion={{ duration: 250 }}
          trigger={(sheet) => (
            <Button label={side!} onPress={sheet.open} width={200} height={64} style={look}>
              <Text {...label}>{side!}</Text>
            </Button>
          )}
        >
          <Text {...body}>{`side="${side}"`}</Text>
          <Close />
        </Sheet>
      ))}
    </List>
  );
};
