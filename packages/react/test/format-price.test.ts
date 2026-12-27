import { expect, test } from "vitest";
import { formatPrice } from "../src/index.ts";

test.each([
  [7000, "$70"],
  [3334, "$33.34"],
  [3330, "$33.30"],
  [144900, "$1,449"],
  [0, "$0"],
  [-1500, "-$15"],
])("formats %i cents as %s", (cents, expected) => {
  expect(formatPrice(cents)).toBe(expected);
});

test("follows the locale and currency", () => {
  expect(formatPrice(79999, { currency: "EUR", locale: "de-DE" })).toBe("799,99\u00a0€");
});
