import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { Button } from "../foundations/button.tsx";
import { OrderSummary } from "./order-summary.tsx";

const meta = {
  title: "Cart/OrderSummary",
  component: OrderSummary,
  args: {
    rows: [
      { label: "Phones and accessories", cents: 82800 },
      { label: "Shipping", cents: 0 },
      { label: "Due today", cents: 82800, total: true },
      { label: "Then monthly", cents: 7000, per: "month", total: true },
    ],
  },
  argTypes: { children: { control: false } },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 400 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    guidance: {
      use: [
        "Show the totals in the cart drawer, next to the checkout form and on the confirmation. Same rows, same order.",
        "Keep what is due today apart from what is due every month.",
      ],
      avoid: [
        "Calculating totals in the browser for a real order. Pass the amounts the server priced.",
        "Surprises: if taxes or fees are missing, say so in `note`.",
      ],
      accessibility: [
        "Labels and amounts are paired in a description list, so each amount is read with its label.",
      ],
    } satisfies Guidance,
  },
} satisfies Meta<typeof OrderSummary>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithSavingsAndAction: Story = {
  args: {
    savingsCents: 20000,
    note: "Taxes and fees are not included.",
    children: <Button block>Check out</Button>,
  },
};
