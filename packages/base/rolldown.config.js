import { packageConfig } from "../../rolldown.shared.js";

export default packageConfig(import.meta.dirname, { index: "src/index.ts", "jsx-runtime": "src/jsx-runtime.ts" });
