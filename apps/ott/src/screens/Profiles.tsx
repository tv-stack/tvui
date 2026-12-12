import { Box, useTheme } from "@tvui-kit/component";
import { ProfilePicker } from "@tvui-kit/block/profile-picker";
import { profiles } from "../data";
import { paths, reset } from "../router";
import { profileId, setProfileId } from "../state";
import { stage } from "../desktop";

export function Profiles() {
  const theme = useTheme();
  return (
    <Box width={stage.width} height={stage.height} color={theme.colors.background}>
      <ProfilePicker
        profiles={profiles}
        selected={profileId()}
        onSelect={(p) => {
          setProfileId(String(p.id));
          reset(paths.home);
        }}
        onAdd={() => {}}
      />
    </Box>
  );
}
