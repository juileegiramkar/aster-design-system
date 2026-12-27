import { useId, type ComponentProps } from "react";
import { cx } from "../foundations/cx.ts";
import { describe, FieldError, Hint, type FieldProps } from "./field.tsx";

export type TextFieldProps = FieldProps &
  Omit<ComponentProps<"input">, "size" | "placeholder"> & {
    /** Tells the browser what to fill in, e.g. "email". Required by WCAG for personal details. */
    autoComplete?: string;
  };

/** Takes one line of text. Fields are required unless `required={false}`. */
export function TextField({ label, hint, error, required = true, className, ...input }: TextFieldProps) {
  const generatedId = useId();
  const id = input.id ?? generatedId;

  return (
    <div className={cx("aster-field", className)}>
      <label htmlFor={id} className="aster-field__label">
        {label}
        {!required && <span className="aster-field__optional"> (optional)</span>}
      </label>
      <Hint id={id}>{hint}</Hint>
      <input
        type="text"
        {...input}
        id={id}
        required={required}
        {...describe(id, { hint, error })}
        className="aster-field__control"
      />
      <FieldError id={id}>{error}</FieldError>
    </div>
  );
}
