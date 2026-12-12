import { expect, test } from "vitest";
import { createTestHost, mount } from "@tvui-kit/adapter-test";
import { Button } from "@tvui-kit/component";
import { TitleDetail } from ".";
import { EpisodeList } from "../episodes";

const seasons = [
  { id: 1, label: "Season 1", episodes: [{ id: "1-1", number: 1, title: "Arrival", duration: "44m" }, { id: "1-2", number: 2, title: "Tides", duration: "41m" }] },
  { id: 2, label: "Season 2", episodes: [{ id: "2-1", number: 1, title: "Return", duration: "47m", progress: 0.5 }] },
];

test("header text, actions focused first; Down reaches the episodes", async () => {
  const { root, host } = await mount(() => (
    <TitleDetail
      title="Northern Line"
      meta={["2023", "2 seasons"]}
      tags={["Drama", "Mystery"]}
      description="Strangers on a night train."
      credits="Starring A. Example"
      poster="p.jpg"
      backdrop="b.jpg"
      actions={
        <>
          <Button>Play</Button>
          <Button variant="secondary">My list</Button>
        </>
      }
    >
      <EpisodeList seasons={seasons} />
    </TitleDetail>
  ));
  await Promise.resolve();
  const texts = [...root.walk()].filter((n) => n.kind === "text").map((n) => n.text);
  expect(texts.slice(0, 5)).toEqual(["Northern Line", "2023 · 2 seasons", "Drama, Mystery", "Strangers on a night train.", "Starring A. Example"]);
  expect(host.focused()!.label).toBe("Play");
  host.key("down");
  expect(host.focused()!.label).toBe("Season 1, 2 episodes");
  host.key("down");
  expect(host.focused()!.label).toBe("Episode 1, Arrival, 44m");
  host.key("up");
  host.key("up");
  expect(host.focused()!.label).toBe("Play");
});

test("fills the stage the adapter reports: a wide window's, or 1920x1080 on a TV", async () => {
  const host = createTestHost();
  host.viewport = () => ({ width: 2560, height: 1200 });
  const { root } = await mount(() => <TitleDetail title="Wide" backdrop="b.jpg" />, host);
  const top = [...root.walk()].find((n) => n.kind === "box")!;
  expect([top.props.width, top.props.height]).toEqual([2560, 1200]);
  const tv = await mount(() => <TitleDetail title="TV" />);
  const box = [...tv.root.walk()].find((n) => n.kind === "box")!;
  expect([box.props.width, box.props.height]).toEqual([1920, 1080]);
});
