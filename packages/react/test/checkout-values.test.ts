import { expect, test } from "vitest";
import { readCheckout, validateCheckout } from "../src/index.ts";

const complete = {
  fullName: " Ada Park ",
  email: "ada@example.com",
  "shipping.line1": "12 Harbor Street",
  "shipping.city": "Oakland",
  "shipping.state": "CA",
  "shipping.zip": "94607",
};

function read(fields: Record<string, string>) {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.set(name, value);
  return readCheckout(data);
}

test("accepts a complete order, and bills the shipping address", () => {
  const values = read(complete);
  expect(validateCheckout(values)).toEqual({});
  expect(values.fullName).toBe("Ada Park");
  expect(values.billing).toEqual(values.shipping);
});

test("reports every missing field at once", () => {
  expect(Object.keys(validateCheckout(read({}), { requireDelivery: true, requireTerms: true }))).toEqual([
    "fullName",
    "email",
    "shipping.line1",
    "shipping.city",
    "shipping.state",
    "shipping.zip",
    "delivery",
    "acceptedTerms",
  ]);
});

test.each(["ada", "ada@", "ada@example", "ada park@example.com"])("rejects the email %s", (email) => {
  expect(validateCheckout(read({ ...complete, email }))).toHaveProperty("email");
});

test.each([
  ["94607", true],
  ["94607-1234", true],
  ["9460", false],
  ["ABCDE", false],
])("ZIP code %s is valid: %s", (zip, valid) => {
  expect("shipping.zip" in validateCheckout(read({ ...complete, "shipping.zip": zip }))).toBe(!valid);
});

test("checks a separate billing address on its own", () => {
  const errors = validateCheckout(read({ ...complete, "billing.line1": "", "billing.city": "Reno" }));
  expect(Object.keys(errors)).toEqual(["billing.line1", "billing.state", "billing.zip"]);
});
