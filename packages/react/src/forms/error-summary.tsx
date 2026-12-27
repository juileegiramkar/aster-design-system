"use client";

import { useId, type MouseEvent, type Ref } from "react";
import { cx } from "../foundations/cx.ts";

export type FormError = {
  message: string;
  /** Id of the control to fix. Leave out for an error about the whole form. */
  fieldId?: string;
};

export type ErrorSummaryProps = {
  errors: FormError[];
  title?: string;
  /** Move focus here after a failed submit: `ref.current.focus()`. */
  ref?: Ref<HTMLDivElement>;
  className?: string;
};

function focusField(event: MouseEvent<HTMLAnchorElement>, fieldId: string) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  event.preventDefault();
  field.focus();
}

/** Lists everything that stopped a form from being sent, with a link to each field. */
export function ErrorSummary({ errors, title = "There is a problem", ref, className }: ErrorSummaryProps) {
  const titleId = useId();
  if (errors.length === 0) return null;

  return (
    <div
      ref={ref}
      role="group"
      aria-labelledby={titleId}
      tabIndex={-1}
      className={cx("aster-error-summary", className)}
    >
      <p id={titleId} className="aster-error-summary__title">
        {title}
      </p>
      <ul role="list" className="aster-error-summary__list">
        {errors.map(({ message, fieldId }) => (
          <li key={fieldId ?? message} className="aster-error-summary__item">
            {fieldId ? (
              <a
                href={`#${fieldId}`}
                onClick={(event) => focusField(event, fieldId)}
                className="aster-error-summary__link"
              >
                {message}
              </a>
            ) : (
              message
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
