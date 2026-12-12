// The styled Input as a currency field: the existing number format and a prefix.
import { createRenderer } from "@tv-ui/adapter-solidtv";
import { Input } from "@tv-ui/component";

createRenderer().render(() => <Input label="Amount" prefix="$" format={{ type: "number", separator: ",", decimal: ".", decimals: 2 }} />);
