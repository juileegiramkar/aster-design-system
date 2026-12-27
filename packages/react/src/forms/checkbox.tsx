import { useId, type ComponentProps } from "react";
import { cx } from "../foundations/cx.ts";
import { describe, FieldError, Hint, type FieldProps } from "./field.tsx";

export type CheckboxProps = FieldProps & Omit<ComponentProps<"input">, "type" | "size">;

/** Turns one thing on or off. */
export function Checkbox({ label, hint, error, className, ...input }: CheckboxProps) {
  const generatedId = useId();
  const id = input.id ?? generatedId;

  return (
    <div className={cx("aster-choice", className)}>
      <label htmlFor={id} className="aster-choice__row">
        <input
          {...input}
          type="checkbox"
          id={id}
          {...describe(id, { hint, error })}
          className="aster-choice__input"
        />
        <span className="aster-choice__label">{label}</span>
      </label>
      <Hint id={id}>{hint}</Hint>
      <FieldError id={id}>{error}</FieldError>
    </div>
  );
}
