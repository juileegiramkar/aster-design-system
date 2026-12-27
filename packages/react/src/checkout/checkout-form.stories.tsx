import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Guidance } from "../../.storybook/guidance.tsx";
import { Price } from "../pricing/price.tsx";
import { CheckoutForm } from "./checkout-form.tsx";
import type { CheckoutErrors } from "./checkout-values.ts";

const placeOrder = () => new Promise<CheckoutErrors | void>((resolve) => setTimeout(resolve, 1000));

const filled = {
  fullName: "Ada Park",
  email: "ada@example.com",
  "shipping.line1": "12 Harbor Street",
  "shipping.city": "Oakland",
  "shipping.state": "CA",
  "shipping.zip": "94607",
  delivery: "standard",
};

const meta = {
  title: "Checkout/CheckoutForm",
  component: CheckoutForm,
  args: {
    onSubmit: placeOrder,
    terms: "I agree to the terms of service.",
    deliveryOptions: [
      { value: "standard", label: "Standard", hint: "3 to 5 business days", aside: "Free" },
      {
        value: "express",
        label: "Express",
        hint: "Next business day",
        aside: <Price cents={1200} size="sm" />,
      },
    ],
  },
  argTypes: { payment: { control: false }, onSubmit: { control: false } },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 640 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    guidance: {
      use: [
        "Take an order on one page, next to an OrderSummary.",
        "Pass what the shop already knows in `defaultValues`.",
        "Put the payment provider's fields in `payment`, so card numbers never reach the shop.",
        "Return the server's errors from `onSubmit`. They show up on the right fields.",
      ],
      avoid: [
        "Relying on its checks alone. They help shoppers; the server decides.",
        "Asking for anything that is not needed to fulfil the order.",
        "Asking people to create an account first.",
      ],
      accessibility: [
        "Every personal field has an `autocomplete` value, so browsers can fill it in (1.3.5).",
        "Billing defaults to the shipping address: nobody types the same thing twice (3.3.7).",
        "After a failed submit, focus moves to a summary that links to each problem (3.3.1), and each message says how to fix it (3.3.3).",
        "Errors appear on submit, not while typing, and go away once fixed.",
      ],
    } satisfies Guidance,
  },
} satisfies Meta<typeof CheckoutForm>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { tags: ["mobile"] };
export const Filled: Story = {
  args: {
    defaultValues: filled,
    payment: <p style={{ margin: 0 }}>The payment provider’s card fields go here.</p>,
  },
};

const submit: Story["play"] = async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Place order" }));
};

export const WithErrors: Story = { tags: ["mobile"], play: submit };

export const RejectedByServer: Story = {
  args: {
    defaultValues: filled,
    terms: undefined,
    onSubmit: async () => ({ form: "Your card was declined. Nothing was charged. Try another card." }),
  },
  play: submit,
};
