"use client";

import { cx } from "../foundations/cx.ts";
import { Icon } from "../foundations/icon.tsx";

export type QuantityStepperProps = {
  value: number;
  onValueChange: (value: number) => void;
  /** What is being counted, for screen readers, e.g. "USB-C charger". */
  label: string;
  min?: number;
  max?: number;
  className?: string;
};

/** Changes a small quantity one step at a time. */
export function QuantityStepper({
  value,
  onValueChange,
  label,
  min = 1,
  max = 10,
  className,
}: QuantityStepperProps) {
  const step = (by: 1 | -1) => {
    const next = value + by;
    // aria-disabled, not disabled: a disabled button would drop keyboard focus at the limit.
    const blocked = next < min || next > max;
    return {
      type: "button" as const,
      "aria-disabled": blocked || undefined,
      onClick: () => !blocked && onValueChange(next),
      className: "aster-stepper__button",
    };
  };

  return (
    <div role="group" aria-label={`Quantity of ${label}`} className={cx("aster-stepper", className)}>
      <button {...step(-1)}>
        <Icon name="minus" />
        <span className="aster-vh">Decrease</span>
      </button>
      <output className="aster-stepper__value">{value}</output>
      <button {...step(1)}>
        <Icon name="plus" />
        <span className="aster-vh">Increase</span>
      </button>
    </div>
  );
}
