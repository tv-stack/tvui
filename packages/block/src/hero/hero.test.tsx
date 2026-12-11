import { expect, test, vi } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { Button } from "@tvui-kit/component";
import { HeroBanner, metaLine } from ".";

test("metaLine joins the facts it is given", () => {
  expect(metaLine(["2024", undefined, "PG", false, "", "1h 52m"])).toBe("2024 · PG · 1h 52m");
});

test("draws eyebrow, title, facts and description; the actions are a focusable row", async () => {
  const play = vi.fn();
  const { root, host } = await mount(() => (
    <HeroBanner
      title="The Glass Orchard"
      eyebrow="New season"
      meta={["2025", "TV-14"]}
      description="A family of growers."
      image="backdrop.jpg"
      autofocus
      actions={
        <>
          <Button onPress={play}>Play</Button>
          <Button variant="secondary">More info</Button>
        </>
      }
    />
  ));
  await Promise.resolve();
  const texts = [...root.walk()].filter((n) => n.kind === "text").map((n) => n.text);
  expect(texts).toEqual(["NEW SEASON", "The Glass Orchard", "2025 · TV-14", "A family of growers.", "Play", "More info"]);
  expect(root.find((n) => n.props.src === "backdrop.jpg")).toBeTruthy();
  expect(host.focused()!.label).toBe("Play");
  host.key("enter");
  expect(play).toHaveBeenCalledOnce();
  host.key("right");
  expect(host.focused()!.label).toBe("More info");
});
