// The styled Input as a currency field: the existing number format and a prefix.
import { createRenderer } from "@tvui-kit/adapter-solidtv";
import { Input } from "@tvui-kit/component";

createRenderer().render(() => <Input label="Amount" prefix="$" format={{ type: "number", separator: ",", decimal: ".", decimals: 2 }} />);
