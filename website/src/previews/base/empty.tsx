// Live versions of the examples on docs/base/empty.
import { Box, Button, Empty, Text } from "@tvui-kit/base";
import { look } from "./look";

const button = (text: string) => (
  <Button label={text} width={240} height={56} style={look}>
    <Text fontSize={28} color="#fafafaff">
      {text}
    </Text>
  </Button>
);

export const usage = () => (
  <Empty
    autofocus
    gap={20}
    media={<Box width={96} height={96} radius={48} color="#262626ff" />}
    title={
      <Text fontSize={40} color="#fafafaff">
        No results
      </Text>
    }
    description={
      <Text fontSize={28} color="#a3a3a3ff">
        Try another word, or browse the categories.
      </Text>
    }
    actions={
      <>
        {button("Search again")}
        {button("Browse")}
      </>
    }
  />
);

export const vertical = () => (
  <Empty
    autofocus
    align="start"
    gap={20}
    title={
      <Text fontSize={40} color="#fafafaff">
        Your list is empty
      </Text>
    }
    description={
      <Text fontSize={28} color="#a3a3a3ff">
        Add shows and films to watch them later.
      </Text>
    }
    actionsOrientation="vertical"
    actions={
      <>
        {button("Browse films")}
        {button("Browse shows")}
      </>
    }
  />
);
