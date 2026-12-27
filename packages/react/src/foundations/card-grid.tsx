import { Children, isValidElement, type ReactNode } from "react";
import { cx } from "./cx.ts";

export type CardGridProps = {
  /** One card per child. */
  children: ReactNode;
  /** What the list holds, for screen readers, e.g. "Phones". */
  label: string;
  /** Narrowest a card may get before the grid drops a column. */
  cardWidth?: "narrow" | "wide";
  className?: string;
};

/** Lays out plan cards or device tiles as a list, with as many columns as fit. */
export function CardGrid({ children, label, cardWidth = "wide", className }: CardGridProps) {
  return (
    // Safari drops list semantics from unstyled lists unless the role is explicit.
    <ul
      role="list"
      aria-label={label}
      className={cx("aster-card-grid", className)}
      data-card-width={cardWidth}
    >
      {Children.toArray(children).map((child, index) => (
        <li key={isValidElement(child) ? child.key : index} className="aster-card-grid__item">
          {child}
        </li>
      ))}
    </ul>
  );
}
