import { useId, type ReactNode } from "react";
import { cx } from "../foundations/cx.ts";
import { Icon } from "../foundations/icon.tsx";
import { Price, type PriceProps } from "../pricing/price.tsx";
import { PromoBadge } from "../pricing/promo-badge.tsx";

export type PlanFeature = {
  label: string;
  /** What the plan gives, e.g. "30 GB". */
  value?: string;
  /** `false` lists the feature as missing, so plans can be compared row by row. */
  included?: boolean;
};

export type PlanCardProps = {
  name: string;
  tagline?: string;
  /** Monthly price of one line. */
  price: Omit<PriceProps, "per" | "size" | "className">;
  features: PlanFeature[];
  /** Marks the plan to steer people to. Use it on one plan at most. */
  highlight?: string;
  /** The offer that applies to this plan. */
  promo?: ReactNode;
  /** Buttons, main action first. */
  actions: ReactNode;
  headingLevel?: 2 | 3 | 4;
  className?: string;
};

/** Presents one mobile plan: price, what it includes and how to choose it. */
export function PlanCard({
  name,
  tagline,
  price,
  features,
  highlight,
  promo,
  actions,
  headingLevel = 3,
  className,
}: PlanCardProps) {
  const headingId = useId();
  const Heading = `h${headingLevel}` as const;

  return (
    <article
      aria-labelledby={headingId}
      className={cx("aster-plan-card", className)}
      data-highlighted={highlight ? true : undefined}
    >
      {highlight && (
        <PromoBadge tone="highlight" className="aster-plan-card__highlight">
          {highlight}
        </PromoBadge>
      )}
      <Heading id={headingId} className="aster-plan-card__name">
        {name}
      </Heading>
      {tagline && <p className="aster-plan-card__tagline">{tagline}</p>}
      <div className="aster-plan-card__price">
        <Price {...price} per="month" size="lg" />
      </div>
      {promo && <div className="aster-plan-card__promo">{promo}</div>}
      <ul role="list" className="aster-plan-card__features">
        {features.map(({ label, value, included = true }) => (
          <li key={label} className="aster-plan-card__feature" data-included={included}>
            <Icon name={included ? "check" : "minus"} />
            <span className="aster-plan-card__feature-text">
              {!included && <span className="aster-vh">Not included: </span>}
              {value ? (
                <>
                  <span className="aster-plan-card__feature-label">{label}:</span> {value}
                </>
              ) : (
                label
              )}
            </span>
          </li>
        ))}
      </ul>
      <div className="aster-plan-card__actions">{actions}</div>
    </article>
  );
}
