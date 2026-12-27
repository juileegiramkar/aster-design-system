import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { Button } from "./button.tsx";

const meta = {
  title: "Foundations/Button",
  component: Button,
  args: { children: "Choose plan" },
  parameters: {
    guidance: {
      use: [
        "Start an action: add to cart, place an order, remove a line.",
        "Lead to the next page when it is the main step forward. Pass the router's link with `as`.",
        "Say what happens in two or three words, starting with a verb: “Add to cart”, not “OK”.",
      ],
      avoid: [
        "More than one primary button in a view. Make the others secondary or quiet.",
        "Links inside a sentence. Use a plain link.",
        "Disabling a submit button until a form is valid. Let people submit and show what is missing.",
      ],
      accessibility: [
        "44px tall, 36px when small. Both are above the 24px WCAG 2.2 minimum (2.5.8).",
        "`busy` keeps the button focusable, so keyboard users do not lose their place while an order is sent.",
      ],
    } satisfies Guidance,
  },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

const row = { display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" } as const;

export const Primary: Story = {};

export const Variants: Story = {
  render: () => (
    <div style={row}>
      <Button>Add to cart</Button>
      <Button variant="secondary">See details</Button>
      <Button variant="quiet">Clear filters</Button>
    </div>
  ),
};

export const SmallWithIcon: Story = {
  render: () => (
    <div style={row}>
      <Button size="sm" icon="cart">
        Cart
      </Button>
      <Button size="sm" variant="secondary" icon="plus">
        Add a line
      </Button>
      <Button size="sm" variant="quiet">
        Remove
      </Button>
    </div>
  ),
};

export const Busy: Story = { args: { busy: true, children: "Placing order…" } };

export const AsLink: Story = {
  render: () => (
    <Button as="a" href="#plans">
      Compare plans
    </Button>
  ),
};
