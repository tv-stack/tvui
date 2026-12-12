// Live versions of the examples on docs/block/profile-picker.
import { ProfilePicker } from "@tvui-kit/block/profile-picker";

export const usage = () => (
  <ProfilePicker
    width={1600}
    height={840}
    selected="sam"
    profiles={[
      { id: "alex", name: "Alex", color: "#2563ebff" },
      { id: "sam", name: "Sam Rivera", color: "#16a34aff" },
      { id: "kids", name: "Kids", note: "Kids profile", color: "#d97706ff" },
    ]}
    onSelect={(p) => console.log("profile", p.name)}
    onAdd={() => console.log("add profile")}
  />
);
