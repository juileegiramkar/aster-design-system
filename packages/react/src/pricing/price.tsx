import type { ReactNode } from "react";
import { cx } from "../foundations/cx.ts";
import { formatPrice, type PriceFormat } from "./format-price.ts";

export type PriceProps = PriceFormat & {
  cents: number;
  /** Price before the discount. Shown struck through, and read out as "was". */
  wasCents?: number;
  /** Set for a recurring price. */
  per?: "month";
  size?: "sm" | "md" | "lg";
  /** Short condition under the price, e.g. "per line, with AutoPay". */
  note?: ReactNode;
  className?: string;
};

/** Shows what something costs: one-time or monthly, with the old price when discounted. */
export function Price({ cents, wasCents, per, size = "md", note, className, currency, locale }: PriceProps) {
  const format = { currency, locale };
  const discounted = wasCents !== undefined && wasCents > cents;

  return (
    <span className={cx("aster-price", className)} data-size={size}>
      <span className="aster-price__row">
        <span className="aster-price__now">
          {discounted && <span className="aster-vh">Now </span>}
          {formatPrice(cents, format)}
          {per && (
            <>
              <span className="aster-price__per" aria-hidden="true">
                /mo
              </span>
              <span className="aster-vh"> per month</span>
            </>
          )}
        </span>
        {discounted && (
          <s className="aster-price__was">
            <span className="aster-vh">, was </span>
            {formatPrice(wasCents, format)}
          </s>
        )}
      </span>
      {note && <span className="aster-price__note">{note}</span>}
    </span>
  );
}
