import type { Meta, StoryObj } from "@storybook/react";
import { RadioGroup } from "../RadioGroup";
import { Radio } from "../../Radio";
import type { RadioGroupOrientation } from "../RadioGroup.types";

const meta: Meta<typeof RadioGroup> = {
  title: "Components/RadioGroup",
  component: RadioGroup,
  argTypes: {
    orientation: {
      control: "inline-radio",
      options: ["vertical", "horizontal"] satisfies RadioGroupOrientation[],
    },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

export const Default: Story = {
  args: {
    label: "Choose a plan",
    defaultValue: "pro",
    orientation: "vertical",
  },
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value="free" label="Free" />
      <Radio value="pro" label="Pro" />
      <Radio value="team" label="Team" />
    </RadioGroup>
  ),
};

export const Horizontal: Story = {
  args: {
    label: "T-shirt size",
    defaultValue: "m",
    orientation: "horizontal",
  },
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value="s" label="S" />
      <Radio value="m" label="M" />
      <Radio value="l" label="L" />
    </RadioGroup>
  ),
};

export const Disabled: Story = {
  args: {
    label: "Choose a plan",
    defaultValue: "pro",
    disabled: true,
  },
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value="free" label="Free" />
      <Radio value="pro" label="Pro" />
    </RadioGroup>
  ),
};
