import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { Phone } from "../../.storybook/phone.tsx";
import { Button } from "../foundations/button.tsx";
import { PromoBadge } from "../pricing/promo-badge.tsx";
import { CartDrawer, type CartLine } from "./cart-drawer.tsx";
import { OrderSummary } from "./order-summary.tsx";

const lines: CartLine[] = [
  {
    id: "phone",
    name: "Orbit 5 Max",
    detail: "256 GB, Slate, with Unlimited Plus",
    image: <Phone />,
    todayCents: 59900,
    monthlyCents: 7000,
    promo: <PromoBadge emphasis="soft">Save $200</PromoBadge>,
  },
  { id: "charger", name: "USB-C charger", detail: "30 W", todayCents: 2900, quantity: 1 },
];

const meta = {
  title: "Cart/CartDrawer",
  component: CartDrawer,
  args: {
    open: true,
    lines,
    onClose: () => {},
    onRemove: () => {},
    empty: (
      <>
        <p>Your cart is empty.</p>
        <Button variant="secondary">See phones</Button>
      </>
    ),
  },
  argTypes: { lines: { control: false }, footer: { control: false }, empty: { control: false } },
  render: function Render(args) {
    const [open, setOpen] = useState(args.open);
    const [current, setCurrent] = useState(args.lines);
    const today = current.reduce((sum, line) => sum + (line.todayCents ?? 0) * (line.quantity ?? 1), 0);
    const monthly = current.reduce((sum, line) => sum + (line.monthlyCents ?? 0), 0);
    return (
      <>
        <Button icon="cart" onClick={() => setOpen(true)}>
          Open cart
        </Button>
        <CartDrawer
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          lines={current}
          onRemove={(removed) => setCurrent(current.filter((line) => line.id !== removed.id))}
          onQuantityChange={(changed, quantity) =>
            setCurrent(current.map((line) => (line.id === changed.id ? { ...line, quantity } : line)))
          }
          footer={
            <OrderSummary
              rows={[
                { label: "Due today", cents: today, total: true },
                { label: "Then monthly", cents: monthly, per: "month", total: true },
              ]}
            >
              <Button block>Check out</Button>
            </OrderSummary>
          }
        />
      </>
    );
  },
  // A modal covers the whole page, so these stories get a screenshot of the whole page.
  tags: ["modal"],
  parameters: {
    docs: { story: { inline: false, height: "640px" } },
    guidance: {
      use: [
        "Confirm that something was added, and let people carry on shopping.",
        "Put an OrderSummary with one checkout button in `footer`.",
      ],
      avoid: [
        "Opening it by itself on page load. Only open it after an action.",
        "Changing plans or phone options in it. Link back to the phone's page.",
      ],
      accessibility: [
        "A native modal dialog: focus stays inside, Escape closes it, and focus returns to the button that opened it.",
        "Removing a line moves focus to the title and announces what was removed. Otherwise focus would be lost with the button.",
        "On short screens and at 400% zoom the totals scroll along instead of covering the lines (1.4.10, 2.4.11).",
        "Slides in only for people who have not asked for reduced motion.",
      ],
    } satisfies Guidance,
  },
} satisfies Meta<typeof CartDrawer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithItems: Story = { tags: ["mobile"] };
export const Empty: Story = { args: { lines: [] } };
export const Closed: Story = { args: { open: false } };
