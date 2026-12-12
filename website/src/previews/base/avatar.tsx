// Live versions of the examples on docs/base/avatar.
import { Avatar, AvatarGroup, Box, Text } from "@tvui-kit/base";
import { people } from "../assets";
import { usePalette } from "./look";

export const usage = () => {
  const p = usePalette();
  return (
    <Box direction="row" gap={40} align="center">
      <Avatar name="Ada Lovelace" src={people[0]!.src} size={120} />
      <Avatar name="Grace Hopper" size={120} />
      <Avatar name="Alan Turing" size={120} radius={24} fontSize={44} />
      <Avatar
        size={120}
        color={p.line}
        placeholder={
          <Text fontSize={48} color={p.subtle}>
            ?
          </Text>
        }
      />
    </Box>
  );
};

export const group = () => {
  const p = usePalette();
  return <AvatarGroup items={people} limit={4} size={96} ring={{ width: 4, color: p.stage }} />;
};
