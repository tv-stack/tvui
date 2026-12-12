// Live versions of the examples on docs/base/avatar.
import { Avatar, AvatarGroup, Box, Text } from "@tvui-kit/base";
import { people } from "../assets";

export const usage = () => (
  <Box direction="row" gap={40} align="center">
    <Avatar name="Ada Lovelace" src={people[0]!.src} size={120} />
    <Avatar name="Grace Hopper" size={120} />
    <Avatar name="Alan Turing" size={120} radius={24} fontSize={44} />
    <Avatar size={120} color="#404040ff" placeholder={<Text fontSize={48} color="#a3a3a3ff">?</Text>} />
  </Box>
);

export const group = () => <AvatarGroup items={people} limit={4} size={96} ring={{ width: 4, color: "#0a0a0aff" }} />;
