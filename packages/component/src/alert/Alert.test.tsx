import { expect, test, vi } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { withAlpha } from "@tvui-kit/core";
import { Box } from "@tvui-kit/base";
import { darkTheme, lightTheme } from "../theme";
import { Alert, alertColor } from "./Alert";

const c = darkTheme.colors;

test("a warning: tinted frame, icon, title and message; spoken with its variant", async () => {
  const { root, host } = await mount(() => (
    <Alert variant="warning" title="Storage almost full">
      Free up space to keep recording.
    </Alert>
  ));
  expect(root.get("color")).toBe(c.surface);
  expect(root.get("border")).toEqual({ width: 2, color: "#f59e0bff" });
  expect(root.get("width")).toBe(960);
  const [icon, content] = root.children;
  expect(icon!.get("color")).toBe("#f59e0bff");
  expect(icon!.children[0]!.text).toBe("!");
  const [title, message] = content!.children;
  expect(title!.text).toBe("Storage almost full");
  expect(message!.text).toBe("Free up space to keep recording.");
  expect(message!.props.color).toBe(c.mutedForeground);
  expect(host.spoken).toEqual(["Warning: Storage almost full. Free up space to keep recording."]);
});

test("variant colors fall back when the theme has none", () => {
  const bare = darkTheme;
  expect(alertColor(bare, "info")).toBe("#3b82f6ff");
  expect(alertColor(bare, "success")).toBe("#22c55eff");
  expect(alertColor(bare, "warning")).toBe("#f59e0bff");
  expect(alertColor(lightTheme, "success")).toBe("#16a34aff");
  expect(alertColor({ ...lightTheme, colors: { ...lightTheme.colors, success: "#00ff00ff" } }, "success")).toBe("#00ff00ff");
  expect(alertColor(bare, "error")).toBe(c.destructive);
  expect(alertColor(bare, "default")).toBeUndefined();
});

test("actions and the close button form one focus row; Back or × close it", async () => {
  const onRetry = vi.fn();
  const onClose = vi.fn();
  const { root, host } = await mount(() => (
    <Box>
      <Alert variant="error" title="Payment failed" actions={[{ label: "Retry", onPress: onRetry }]} closable autofocus onClose={onClose}>
        Check your card.
      </Alert>
    </Box>
  ));
  await Promise.resolve();
  expect(host.focused()?.label).toBe("Retry");
  host.key("enter");
  expect(onRetry).toHaveBeenCalledOnce();
  expect(onClose).not.toHaveBeenCalled();
  host.key("right");
  expect(host.focused()?.label).toBe("Close");
  host.key("enter");
  expect(onClose).toHaveBeenCalledWith("action");
  expect(root.children).toHaveLength(0);
});

test("a banner: a tinted strip, no title, the message on one line", async () => {
  const { root } = await mount(() => (
    <Alert banner variant="info" title="Maintenance">
      Service will be down tonight.
    </Alert>
  ));
  expect(root.get("radius")).toBe(0);
  expect(root.get("width")).toBe(1600);
  expect(root.get("color")).toBe(withAlpha("#3b82f6ff", 0.16));
  const texts = [...root.walk()].filter((n) => n.kind === "text").map((n) => n.text);
  expect(texts).toEqual(["i", "Service will be down tonight."]);
});

test("icon={false}, a custom glyph, and a default alert without an icon", async () => {
  const none = await mount(() => <Alert icon={false} variant="success">Saved</Alert>);
  expect(none.root.children[0]!.children[0]!.text).toBe("Saved");
  const glyph = await mount(() => <Alert icon="★" variant="info">New</Alert>);
  expect(glyph.root.children[0]!.children[0]!.text).toBe("★");
  const plain = await mount(() => <Alert>Note</Alert>);
  expect(plain.root.get("border")).toEqual({ width: 2, color: c.border });
  expect(plain.root.children).toHaveLength(1);
});
