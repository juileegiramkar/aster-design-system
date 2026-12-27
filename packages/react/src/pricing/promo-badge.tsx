import type { ReactNode } from "react";
import { cx } from "../foundations/cx.ts";
import { Icon } from "../foundations/icon.tsx";

export type PromoBadgeProps = {
  /** The offer in a few words, e.g. "Save $200". */
  children: ReactNode;
  /**
   * `deal`: money off. `ending`: money off, for a limited time.
   * `highlight`: not a price, e.g. "Most popular" or "New".
   */
  tone?: "deal" | "ending" | "highlight";
  /** `soft` is for badges next to a price; `solid` for badges over an image or a card edge. */
  emphasis?: "solid" | "soft";
  className?: string;
};

/** Calls out one offer on a plan or phone. */
export function PromoBadge({ children, tone = "deal", emphasis = "solid", className }: PromoBadgeProps) {
  return (
    <span className={cx("aster-promo-badge", className)} data-tone={tone} data-emphasis={emphasis}>
      {tone !== "highlight" && <Icon name={tone === "ending" ? "clock" : "tag"} />}
      {children}
    </span>
  );
}
