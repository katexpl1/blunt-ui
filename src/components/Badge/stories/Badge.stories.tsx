import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../Badge";
import type { BadgeVariant, BadgeSize } from "../Badge.types";

const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  argTypes: {
    variant: {
      control: "select",
      options: [
        "primary",
        "success",
        "error",
        "warning",
        "info",
      ] satisfies BadgeVariant[],
    },
    size: { control: "select", options: ["sm", "md"] satisfies BadgeSize[] },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Primary: Story = {
  args: {
    children: "primary",
    variant: "primary",
    size: "md",
  },
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
      <Badge variant="primary">primary</Badge>
      <Badge variant="success">success</Badge>
      <Badge variant="error">error</Badge>
      <Badge variant="warning">warning</Badge>
      <Badge variant="info">info</Badge>
    </div>
  ),
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
      <Badge size="sm">small</Badge>
      <Badge size="md">medium</Badge>
    </div>
  ),
};
