import { useId, type ReactNode } from "react";
import { cx } from "../foundations/cx.ts";
import { describe, FieldError, Hint } from "./field.tsx";

export type RadioOption = {
  value: string;
  label: ReactNode;
  hint?: ReactNode;
  /** Shown at the end of the row, e.g. a price. */
  aside?: ReactNode;
};

export type RadioGroupProps = {
  /** The question the options answer. */
  legend: ReactNode;
  name: string;
  options: RadioOption[];
  /** Set together with `onValueChange` to control the choice. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Puts short options next to each other, e.g. colors or storage sizes. */
  inline?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  /** Id of the first radio; the others get a numbered suffix. */
  id?: string;
  className?: string;
};

/** Picks one of a few options that are worth seeing side by side. */
export function RadioGroup({
  legend,
  name,
  options,
  value,
  defaultValue,
  onValueChange,
  inline = false,
  hint,
  error,
  id,
  className,
}: RadioGroupProps) {
  const generatedId = useId();
  const groupId = id ?? generatedId;
  const { "aria-describedby": describedBy } = describe(groupId, { hint, error });

  return (
    <fieldset aria-describedby={describedBy} className={cx("aster-radio-group", className)}>
      <legend className="aster-field__label">{legend}</legend>
      <Hint id={groupId}>{hint}</Hint>
      <div className="aster-radio-group__options" data-inline={inline || undefined}>
        {options.map((option, index) => {
          const optionId = index === 0 ? groupId : `${groupId}-${index}`;
          const labelId = `${optionId}-label`;
          const detailId = `${optionId}-detail`;
          return (
            <label key={option.value} className="aster-radio-group__option">
              <input
                type="radio"
                id={optionId}
                name={name}
                value={option.value}
                checked={value === undefined ? undefined : value === option.value}
                defaultChecked={value === undefined ? defaultValue === option.value : undefined}
                onChange={onValueChange && (() => onValueChange(option.value))}
                aria-labelledby={labelId}
                aria-describedby={option.hint || option.aside ? detailId : undefined}
                className="aster-choice__input"
              />
              <span className="aster-radio-group__text">
                <span id={labelId} className="aster-choice__label">
                  {option.label}
                </span>
                {(option.hint || option.aside) && (
                  <span id={detailId} className="aster-radio-group__detail">
                    {option.hint && <span className="aster-field__hint">{option.hint}</span>}
                    {option.aside && <span className="aster-radio-group__aside">{option.aside}</span>}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>
      <FieldError id={groupId}>{error}</FieldError>
    </fieldset>
  );
}
