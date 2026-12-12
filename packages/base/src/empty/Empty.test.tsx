import { expect, test } from "vitest";
import { mount } from "@tvui-kit/adapter-test";
import { Box, Text } from "../host";
import { Button } from "../button";
import { Empty } from "./Empty";

test("the parts sit in a centered column in a fixed order; the actions are a focus list", async () => {
  const { root, host } = await mount(() => (
    <Empty
      autofocus
      media={<Box width={96} height={96} />}
      title={<Text>No results</Text>}
      description={<Text>Try another search.</Text>}
      actions={
        <>
          <Button label="Clear search" width={10} height={10} />
          <Button label="Browse" width={10} height={10} />
        </>
      }
    >
      <Text>Help</Text>
    </Empty>
  ));
  expect(root.get("direction")).toBe("column");
  expect(root.get("align")).toBe("center");
  const [media, title, description, actions, extra] = root.children;
  expect(media!.get("width")).toBe(96);
  expect(title!.text).toBe("No results");
  expect(description!.text).toBe("Try another search.");
  expect(actions!.kind).toBe("list");
  expect(actions!.get("gap")).toBe(16);
  expect(extra!.text).toBe("Help");
  await Promise.resolve();
  expect(host.focused()?.label).toBe("Clear search");
  host.key("right");
  expect(host.focused()?.label).toBe("Browse");
});

test("speak reads the label when it appears; align and orientation pass through", async () => {
  const { root, host } = await mount(() => (
    <Empty speak label="Your list is empty" align="start" actionsOrientation="vertical" actions={<Button label="A" />} />
  ));
  expect(host.spoken).toEqual(["Your list is empty"]);
  expect(root.get("align")).toBe("start");
  expect(root.children[0]!.orientation).toBe("vertical");
});
