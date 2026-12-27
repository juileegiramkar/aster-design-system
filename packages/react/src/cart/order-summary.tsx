import { useId, type ReactNode } from "react";
import { cx } from "../foundations/cx.ts";
import { Price, type PriceProps } from "../pricing/price.tsx";
import { formatPrice } from "../pricing/format-price.ts";

export type OrderSummaryRow = Pick<PriceProps, "cents" | "per"> & {
  label: string;
  /** Totals stand out from the rows that add up to them. */
  total?: boolean;
};

export type OrderSummaryProps = {
  rows: OrderSummaryRow[];
  /** Everything promotions take off. Hidden when zero. */
  savingsCents?: number;
  /** What the amounts leave out, e.g. "Taxes and fees are not included." */
  note?: ReactNode;
  title?: string;
  headingLevel?: 2 | 3;
  /** The next step, e.g. a checkout button. */
  children?: ReactNode;
  className?: string;
};

/** Adds up a cart or order. Amounts come from the server; this only displays them. */
export function OrderSummary({
  rows,
  savingsCents = 0,
  note,
  title = "Order summary",
  headingLevel = 2,
  children,
  className,
}: OrderSummaryProps) {
  const headingId = useId();
  const Heading = `h${headingLevel}` as const;

  return (
    <section aria-labelledby={headingId} className={cx("aster-order-summary", className)}>
      <Heading id={headingId} className="aster-order-summary__title">
        {title}
      </Heading>
      <dl className="aster-order-summary__rows">
        {rows.map((row, index) => (
          // Two lines can have the same plan, so labels are not unique.
          <div key={index} className="aster-order-summary__row" data-total={row.total || undefined}>
            <dt className="aster-order-summary__label">{row.label}</dt>
            <dd className="aster-order-summary__amount">
              <Price cents={row.cents} per={row.per} size={row.total ? "md" : "sm"} />
            </dd>
          </div>
        ))}
      </dl>
      {savingsCents > 0 && (
        <p className="aster-order-summary__savings">You save {formatPrice(savingsCents)}</p>
      )}
      {note && <p className="aster-order-summary__note">{note}</p>}
      {children && <div className="aster-order-summary__actions">{children}</div>}
    </section>
  );
}
