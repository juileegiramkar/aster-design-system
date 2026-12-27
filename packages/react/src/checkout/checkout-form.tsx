"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { cx } from "../foundations/cx.ts";
import { Button } from "../foundations/button.tsx";
import { Checkbox } from "../forms/checkbox.tsx";
import { ErrorSummary } from "../forms/error-summary.tsx";
import { FormSection } from "../forms/form-section.tsx";
import { RadioGroup, type RadioOption } from "../forms/radio-group.tsx";
import { SelectField } from "../forms/select-field.tsx";
import { TextField } from "../forms/text-field.tsx";
import {
  readCheckout,
  validateCheckout,
  type CheckoutErrors,
  type CheckoutField,
  type CheckoutValues,
} from "./checkout-values.ts";
import { US_STATES } from "./us-states.ts";

export type CheckoutFormProps = {
  /**
   * Sends a complete, checked order. Resolve with errors to show them on the
   * form, or with nothing once the order is placed.
   */
  onSubmit: (values: CheckoutValues) => Promise<CheckoutErrors | void>;
  /** What the shop already knows, so nobody types it twice. */
  defaultValues?: Partial<Record<CheckoutField, string>>;
  /** Leave out when there is nothing to choose. */
  deliveryOptions?: RadioOption[];
  /**
   * The payment provider's own card fields, e.g. Stripe's Payment Element.
   * This form never sees card numbers.
   */
  payment?: ReactNode;
  /** What the shopper agrees to. Leave out when no consent is needed. */
  terms?: ReactNode;
  submitLabel?: string;
  className?: string;
};

/** Everything between the cart and a placed order: contact, addresses, delivery, payment, consent. */
export function CheckoutForm({
  onSubmit,
  defaultValues = {},
  deliveryOptions = [],
  payment,
  terms,
  submitLabel = "Place order",
  className,
}: CheckoutFormProps) {
  const formId = useId();
  const summary = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [sending, setSending] = useState(false);
  const [billingSame, setBillingSame] = useState(true);

  const rules = { requireDelivery: deliveryOptions.length > 0, requireTerms: Boolean(terms) };
  const fieldId = (name: CheckoutField) => `${formId}-${name}`;
  const field = (name: CheckoutField) => ({
    id: fieldId(name),
    name,
    error: errors[name],
    defaultValue: defaultValues[name],
  });

  useEffect(() => {
    if (failedAttempts > 0) summary.current?.focus();
  }, [failedAttempts]);

  function fail(found: CheckoutErrors) {
    setErrors(found);
    setFailedAttempts((count) => count + 1);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const values = readCheckout(new FormData(event.currentTarget));
    const found = validateCheckout(values, rules);
    if (Object.keys(found).length > 0) return fail(found);

    setErrors({});
    setSending(true);
    try {
      const rejected = await onSubmit(values);
      if (rejected && Object.keys(rejected).length > 0) fail(rejected);
    } catch {
      fail({ form: "We could not place your order. Nothing was charged. Please try again." });
    } finally {
      setSending(false);
    }
  }

  const keepErrors = (keep: (name: string) => boolean) =>
    setErrors((current) => Object.fromEntries(Object.entries(current).filter(([name]) => keep(name))));

  // Errors go away as soon as they are fixed, but new ones only appear on submit.
  function clearFixedErrors(event: FormEvent<HTMLFormElement>) {
    const remaining = validateCheckout(readCheckout(new FormData(event.currentTarget)), rules);
    keepErrors((name) => name === "form" || name in remaining);
  }

  const address = (kind: "shipping" | "billing") => (
    <>
      <TextField {...field(`${kind}.line1`)} label="Street address" autoComplete={`${kind} address-line1`} />
      <TextField
        {...field(`${kind}.line2`)}
        label="Apartment, suite"
        autoComplete={`${kind} address-line2`}
        required={false}
      />
      <div className="aster-checkout-form__place">
        <TextField {...field(`${kind}.city`)} label="City" autoComplete={`${kind} address-level2`} />
        <SelectField
          {...field(`${kind}.state`)}
          label="State"
          options={US_STATES}
          prompt="Select a state"
          autoComplete={`${kind} address-level1`}
        />
        <TextField
          {...field(`${kind}.zip`)}
          label="ZIP code"
          inputMode="numeric"
          autoComplete={`${kind} postal-code`}
        />
      </div>
    </>
  );

  return (
    <form
      noValidate
      onSubmit={submit}
      onChange={clearFixedErrors}
      aria-busy={sending || undefined}
      className={cx("aster-checkout-form", className)}
    >
      <ErrorSummary
        ref={summary}
        errors={Object.entries(errors).map(([name, message]) => ({
          message,
          fieldId: name === "form" ? undefined : fieldId(name as CheckoutField),
        }))}
      />

      <FormSection title="Contact">
        <TextField {...field("fullName")} label="Full name" autoComplete="name" />
        <TextField
          {...field("email")}
          label="Email"
          hint="We send your order confirmation here."
          type="email"
          autoComplete="email"
        />
      </FormSection>

      <FormSection title="Shipping address">{address("shipping")}</FormSection>

      {deliveryOptions.length > 0 && (
        <RadioGroup
          legend="Delivery"
          id={fieldId("delivery")}
          name="delivery"
          options={deliveryOptions}
          defaultValue={defaultValues.delivery}
          error={errors.delivery}
        />
      )}

      <FormSection title="Billing address">
        <Checkbox
          label="Same as shipping address"
          checked={billingSame}
          onChange={(event) => {
            setBillingSame(event.target.checked);
            keepErrors((name) => !name.startsWith("billing."));
          }}
        />
        {!billingSame && address("billing")}
      </FormSection>

      {payment && <FormSection title="Payment">{payment}</FormSection>}

      {terms && (
        <Checkbox
          id={fieldId("acceptedTerms")}
          name="acceptedTerms"
          label={terms}
          error={errors.acceptedTerms}
          required
        />
      )}

      <Button type="submit" busy={sending} className="aster-checkout-form__submit">
        {sending ? "Placing order…" : submitLabel}
      </Button>
      <p role="status" className="aster-vh">
        {sending && "Placing your order"}
      </p>
    </form>
  );
}
