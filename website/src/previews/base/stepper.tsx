// Live versions of the examples on docs/base/stepper.
import { createSignal } from "solid-js";
import { Button, List, Stepper, Text, type StepItem } from "@tvui-kit/base";
import { look } from "./look";

const steps: StepItem[] = [{ label: "Account" }, { label: "Plan" }, { label: "Payment" }, { label: "Done" }];

export const usage = () => <Stepper steps={steps} defaultCurrent={1} textColor="#fafafaff" connectorColor="#404040ff" completeConnectorColor="#3b82f6ff" />;

export const interactive = () => {
  const [current, setCurrent] = createSignal(2);
  return (
    <List orientation="vertical" gap={40}>
      <Stepper
        autofocus
        interactive
        steps={steps}
        current={current()}
        onCurrentChange={setCurrent}
        textColor="#fafafaff"
        connectorColor="#404040ff"
        completeConnectorColor="#3b82f6ff"
        stepStyle={{ ...look, justify: "start", padding: [12, 20], color: "#00000000" }}
      />
      <List gap={24}>
        <Button label="Back" width={160} height={64} style={look} onPress={() => setCurrent((c) => Math.max(0, c - 1))}>
          <Text fontSize={30}>Back</Text>
        </Button>
        <Button label="Next" width={160} height={64} style={look} onPress={() => setCurrent((c) => Math.min(steps.length - 1, c + 1))}>
          <Text fontSize={30}>Next</Text>
        </Button>
      </List>
    </List>
  );
};

export const vertical = () => (
  <Stepper
    orientation="vertical"
    steps={[
      { label: "Pair the remote", description: "Hold OK and Back for 3 seconds" },
      { label: "Connect to Wi-Fi", description: "Home network" },
      { label: "Sign in", description: "Scan the code with your phone", error: true },
      { label: "Pick your apps" },
    ]}
    defaultCurrent={2}
    connectorLength={40}
    textColor="#fafafaff"
    descriptionColor="#a3a3a3ff"
    connectorColor="#404040ff"
    completeConnectorColor="#3b82f6ff"
    align="start"
  />
);
