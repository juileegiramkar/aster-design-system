import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { QuantityStepper } from "./quantity-stepper.tsx";

const meta = {
  title: "Cart/QuantityStepper",
  component: QuantityStepper,
  args: { value: 2, label: "USB-C charger", onValueChange: () => {} },
  render: function Render(args) {
    const [value, setValue] = useState(args.value);
    return <QuantityStepper {...args} value={value} onValueChange={setValue} />;
  },
  parameters: {
    guidance: {
      use: ["Change how many of an accessory to buy, right in the cart."],
      avoid: [
        "Phone lines. Each line has its own plan and number, so add another line instead.",
        "Large or typed quantities. Use a TextField.",
      ],
      accessibility: [
        "The new quantity is announced after each press.",
        "At a limit the button stays focusable, so keyboard focus does not jump away.",
        "Buttons are 36px, above the 24px minimum (2.5.8).",
      ],
    } satisfies Guidance,
  },
} satisfies Meta<typeof QuantityStepper>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const AtMinimum: Story = { args: { value: 1 } };
