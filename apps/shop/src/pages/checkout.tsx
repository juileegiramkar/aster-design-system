import { Button, CheckoutForm, OrderSummary } from "@aster/react";
import { itemRows, totals, useCart } from "../cart.tsx";
import { Link, navigate } from "../router.tsx";

export function CheckoutPage() {
  const cart = useCart();
  const { rows, savingsCents } = totals(cart.items);

  if (cart.items.length === 0) {
    return (
      <div className="stack">
        <title>Checkout · Aster Mobile</title>
        <h1>Checkout</h1>
        <p>Your cart is empty, so there is nothing to order yet.</p>
        <div>
          <Button as={Link} href="/phones">
            See phones
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="stack">
      <title>Checkout · Aster Mobile</title>
      <h1>Checkout</h1>
      <div className="checkout">
        <CheckoutForm
          onSubmit={async () => {
            await new Promise((resolve) => setTimeout(resolve, 600));
            cart.clear();
            navigate("/order-confirmed");
          }}
          deliveryOptions={[
            { value: "standard", label: "Standard", hint: "3 to 5 business days", aside: "Free" },
            { value: "pickup", label: "Pick up in a store", hint: "Ready in 2 hours", aside: "Free" },
          ]}
          defaultValues={{ delivery: "standard" }}
          payment={<p>This is a demo. No card is needed and nothing is charged.</p>}
          terms="I understand that this is a demo order and nothing will be delivered."
        />
        <div className="checkout__summary">
          <OrderSummary
            rows={[...itemRows(cart.items), { label: "Delivery", cents: 0 }, ...rows]}
            savingsCents={savingsCents}
            note="Taxes and fees are not included."
          />
        </div>
      </div>
    </div>
  );
}

export function ConfirmedPage() {
  return (
    <div className="stack">
      <title>Order placed · Aster Mobile</title>
      <h1>Thank you, your order is placed</h1>
      <p>This is a demo, so nothing was charged and no email is on its way.</p>
      <div>
        <Button as={Link} href="/phones" variant="secondary">
          Back to phones
        </Button>
      </div>
    </div>
  );
}
