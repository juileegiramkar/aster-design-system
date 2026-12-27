import { useId, type ComponentProps } from "react";
import { cx } from "../foundations/cx.ts";
import { Icon } from "../foundations/icon.tsx";
import { describe, FieldError, Hint, type FieldProps } from "./field.tsx";

export type SelectOption = { value: string; label: string };

export type SelectFieldProps = FieldProps &
  Omit<ComponentProps<"select">, "size" | "children" | "multiple"> & {
    options: SelectOption[];
    /** First, empty choice, e.g. "Select a state". */
    prompt?: string;
  };

/** Picks one option from a long list, using the browser's own picker. */
export function SelectField({
  label,
  hint,
  error,
  options,
  prompt,
  required = true,
  className,
  ...select
}: SelectFieldProps) {
  const generatedId = useId();
  const id = select.id ?? generatedId;

  return (
    <div className={cx("aster-field", className)}>
      <label htmlFor={id} className="aster-field__label">
        {label}
        {!required && <span className="aster-field__optional"> (optional)</span>}
      </label>
      <Hint id={id}>{hint}</Hint>
      <span className="aster-select">
        <select
          {...select}
          id={id}
          required={required}
          {...describe(id, { hint, error })}
          className="aster-field__control"
        >
          {prompt && <option value="">{prompt}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <Icon name="chevron" />
      </span>
      <FieldError id={id}>{error}</FieldError>
    </div>
  );
}
