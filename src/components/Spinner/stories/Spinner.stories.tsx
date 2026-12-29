import type { Meta, StoryObj } from "@storybook/react";
import { Spinner } from "../Spinner";
import type { SpinnerSize, SpinnerWeight } from "../Spinner.types";

const meta: Meta<typeof Spinner> = {
  title: "Components/Spinner",
  component: Spinner,
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"] satisfies SpinnerSize[],
    },
    weight: {
      control: "select",
      options: ["thin", "normal", "bold"] satisfies SpinnerWeight[],
    },
    color: { control: "color" },
    label: {
      control: "text",
      description: "Accessible name (aria-label) — not shown visually.",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Spinner>;

export const Default: Story = {
  args: {
    size: "md",
    weight: "normal",
  },
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </div>
  ),
};

export const Weights: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
      <Spinner weight="thin" size="lg" />
      <Spinner weight="normal" size="lg" />
      <Spinner weight="bold" size="lg" />
    </div>
  ),
};

export const CustomColor: Story = {
  args: {
    size: "md",
    color: "#e11d48",
  },
};
