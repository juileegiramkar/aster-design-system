import { US_STATES } from "./us-states.ts";

const addressFields = ["line1", "line2", "city", "state", "zip"] as const;
type AddressField = (typeof addressFields)[number];

export type Address = Record<AddressField, string>;

export type CheckoutValues = {
  fullName: string;
  email: string;
  shipping: Address;
  /** Same as `shipping` unless the shopper entered another one. */
  billing: Address;
  /** Value of the chosen delivery option; empty when none are offered. */
  delivery: string;
  acceptedTerms: boolean;
};

export type CheckoutField =
  | "fullName"
  | "email"
  | `shipping.${AddressField}`
  | `billing.${AddressField}`
  | "delivery"
  | "acceptedTerms";

/** Messages by field. `form` is for problems that belong to no field, e.g. a declined card. */
export type CheckoutErrors = Partial<Record<CheckoutField | "form", string>>;

export type CheckoutRules = {
  requireDelivery?: boolean;
  requireTerms?: boolean;
};

/** Collects the form's fields, trimmed. */
export function readCheckout(data: FormData): CheckoutValues {
  const text = (name: CheckoutField) => String(data.get(name) ?? "").trim();
  const address = (kind: "shipping" | "billing") =>
    Object.fromEntries(addressFields.map((field) => [field, text(`${kind}.${field}`)])) as Address;

  const shipping = address("shipping");
  return {
    fullName: text("fullName"),
    email: text("email"),
    shipping,
    billing: data.has("billing.line1") ? address("billing") : shipping,
    delivery: text("delivery"),
    acceptedTerms: data.has("acceptedTerms"),
  };
}

/** Checks what a browser can check. The server still has to validate the order. */
export function validateCheckout(values: CheckoutValues, rules: CheckoutRules = {}): CheckoutErrors {
  const errors: CheckoutErrors = {};
  if (values.fullName.length < 2) errors.fullName = "Enter your full name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter an email address like name@example.com";
  }

  const checkAddress = (kind: "shipping" | "billing", label: string) => {
    const address = values[kind];
    if (address.line1.length < 3) errors[`${kind}.line1`] = `Enter the ${label} street address`;
    if (address.city.length < 2) errors[`${kind}.city`] = `Enter the ${label} city`;
    if (!US_STATES.some((state) => state.value === address.state)) {
      errors[`${kind}.state`] = `Select the ${label} state`;
    }
    if (!/^\d{5}(-\d{4})?$/.test(address.zip)) errors[`${kind}.zip`] = `Enter a 5-digit ${label} ZIP code`;
  };
  checkAddress("shipping", "shipping");
  if (values.billing !== values.shipping) checkAddress("billing", "billing");

  if (rules.requireDelivery && !values.delivery) errors.delivery = "Choose a delivery option";
  if (rules.requireTerms && !values.acceptedTerms)
    errors.acceptedTerms = "Accept the terms to place the order";
  return errors;
}
