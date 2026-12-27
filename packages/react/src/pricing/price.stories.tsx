import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { Price } from "./price.tsx";

const meta = {
  title: "Pricing/Price",
  component: Price,
  args: { cents: 7000 },
  parameters: {
    guidance: {
      use: [
        "Show any amount a shopper pays. Pass cents, so no rounding happens on the way.",
        "Show a discount with `wasCents`. It has to be a price that was really charged before.",
        "Put the condition behind a price in `note`: “per line, with AutoPay”.",
      ],
      avoid: [
        "Formatting amounts by hand, or `.toFixed(2)`.",
        "A monthly price without `per`. “$33” and “$33/mo” are different promises.",
      ],
      accessibility: [
        "Read as “Now $70 per month, was $85”. Screen readers mostly skip strikethrough, so the words are in the markup.",
        "The old price is told apart by the line and its size, not by color alone (1.4.1).",
      ],
    } satisfies Guidance,
  },
} satisfies Meta<typeof Price>;
export default meta;
type Story = StoryObj<typeof meta>;

export const OneTime: Story = { args: { cents: 79999 } };
export const Monthly: Story = { args: { per: "month", size: "lg", note: "per line, with AutoPay" } };
export const Discounted: Story = { args: { cents: 59900, wasCents: 79900 } };
export const DiscountedMonthly: Story = { args: { per: "month", wasCents: 8500, size: "lg" } };
export const Small: Story = { args: { cents: 3334, per: "month", size: "sm" } };
export const Euros: Story = { args: { cents: 79999, currency: "EUR", locale: "de-DE" } };
