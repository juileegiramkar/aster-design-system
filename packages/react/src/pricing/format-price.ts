export type PriceFormat = {
  /** ISO 4217 code. */
  currency?: string;
  locale?: string;
};

/** Formats an amount in cents, leaving out the cents of whole amounts: "$70", "$33.34". */
export function formatPrice(cents: number, { currency = "USD", locale = "en-US" }: PriceFormat = {}) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}
