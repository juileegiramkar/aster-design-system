import type { ReactNode } from "react";
import { cx } from "../foundations/cx.ts";

export type FormSectionProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

/** Groups related fields under a title, e.g. "Shipping address". */
export function FormSection({ title, children, className }: FormSectionProps) {
  return (
    <fieldset className={cx("aster-form-section", className)}>
      <legend className="aster-form-section__title">{title}</legend>
      <div className="aster-form-section__fields">{children}</div>
    </fieldset>
  );
}
