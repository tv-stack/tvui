// Live versions of the examples on docs/component/stepper.
import { createSignal } from "solid-js";
import { Button, List, Stepper, type StepItem } from "@tvui-kit/component";

const steps: StepItem[] = [{ label: "Account" }, { label: "Plan" }, { label: "Payment" }, { label: "Done" }];

export const usage = () => <Stepper steps={steps} defaultCurrent={1} />;

export const wizard = () => {
  const [current, setCurrent] = createSignal(1);
  return (
    <List orientation="vertical" gap={48}>
      <Stepper interactive steps={steps} current={current()} onCurrentChange={setCurrent} />
      <List>
        <Button variant="secondary" disabled={current() === 0} onPress={() => setCurrent((c) => c - 1)}>
          Back
        </Button>
        <Button autofocus disabled={current() === steps.length - 1} onPress={() => setCurrent((c) => c + 1)}>
          Next
        </Button>
      </List>
    </List>
  );
};

export const descriptions = () => (
  <Stepper
    orientation="vertical"
    defaultCurrent={2}
    connectorLength={32}
    align="start"
    steps={[
      { label: "Pair the remote", description: "Hold OK and Back for 3 seconds" },
      { label: "Connect to Wi-Fi", description: "Home network" },
      { label: "Sign in", description: "Scan the code with your phone" },
      { label: "Pick your apps", description: "You can change them later" },
    ]}
  />
);

export const labelsBelow = () => (
  <Stepper
    labelPlacement="bottom"
    defaultCurrent={2}
    steps={[
      { label: "Cart", icon: "1" },
      { label: "Delivery", description: "Tomorrow" },
      { label: "Payment", error: true, description: "Card declined" },
      { label: "Confirm" },
    ]}
  />
);

export const sizes = () => (
  <List orientation="vertical" gap={40}>
    <Stepper size="sm" steps={steps} defaultCurrent={2} />
    <Stepper size="md" steps={steps} defaultCurrent={2} />
    <Stepper size="lg" steps={steps.slice(0, 3)} defaultCurrent={1} />
  </List>
);

export const nonLinear = () => (
  <Stepper
    autofocus
    interactive
    linear={false}
    defaultCurrent={0}
    steps={[{ label: "Profile" }, { label: "Avatar" }, { label: "Parental controls", disabled: true }, { label: "Language" }]}
  />
);
