import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { Price } from "../pricing/price.tsx";
import { RadioGroup } from "./radio-group.tsx";

const meta = {
  title: "Forms/RadioGroup",
  component: RadioGroup,
  args: {
    legend: "Delivery",
    name: "delivery",
    defaultValue: "standard",
    options: [
      { value: "standard", label: "Standard", hint: "3 to 5 business days", aside: "Free" },
      {
        value: "express",
        label: "Express",
        hint: "Next business day",
        aside: <Price cents={1200} size="sm" />,
      },
    ],
  },
  argTypes: { options: { control: false } },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 480 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    guidance: {
      use: [
        "Pick one of two to five options that are worth comparing: delivery, storage, color, payment.",
        "Show what changes with the choice, such as the price, in `aside`.",
      ],
      avoid: ["Long lists. Use SelectField.", "A default that costs more than another option."],
      accessibility: [
        "The question is the group's name, so it is read with the first option (1.3.1).",
        "The choice shows in the radio itself, not only in the border color (1.4.1).",
        "The whole row is clickable.",
      ],
    } satisfies Guidance,
  },
} satisfies Meta<typeof RadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Narrow: Story = {
  args: {
    legend: "Payment",
    name: "payment",
    defaultValue: "monthly",
    options: [
      { value: "monthly", label: "Pay monthly", hint: "$0 down, 0% APR for 24 months", aside: "$34.59/mo" },
      { value: "full", label: "Pay in full", hint: "One payment at checkout", aside: "$829.99" },
      { value: "later", label: "Decide later" },
    ],
  },
  decorators: [
    (Story) => (
      <div style={{ width: 328, maxWidth: "100%" }}>
        <Story />
      </div>
    ),
  ],
};
export const Inline: Story = {
  args: {
    inline: true,
    legend: "Storage",
    name: "storage",
    defaultValue: undefined,
    options: [
      { value: "128", label: "128 GB" },
      { value: "256", label: "256 GB" },
    ],
  },
};
export const WithError: Story = { args: { defaultValue: undefined, error: "Choose a delivery option" } };
