import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { Checkbox } from "./checkbox.tsx";

const meta = {
  title: "Forms/Checkbox",
  component: Checkbox,
  args: { label: "Same as shipping address", defaultChecked: true },
  parameters: {
    guidance: {
      use: [
        "A yes-or-no answer that takes effect with the form.",
        "Consent. Leave it unchecked, and say exactly what people agree to.",
      ],
      avoid: ["Pre-checked marketing or paid extras.", "Negative labels such as “Do not send me offers”."],
      accessibility: ["24px box, and the whole label is clickable (2.5.8)."],
    } satisfies Guidance,
  },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Checked: Story = {};
export const WithError: Story = {
  args: {
    label: "I agree to the terms of service.",
    defaultChecked: false,
    error: "Accept the terms to place the order",
  },
};
