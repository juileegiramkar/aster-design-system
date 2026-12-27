import type { ReactNode } from "react";
import { Icon } from "../foundations/icon.tsx";

export type FieldProps = {
  label: ReactNode;
  /** Help that is needed before answering. */
  hint?: ReactNode;
  /** What is wrong and how to fix it. Its presence marks the field invalid. */
  error?: ReactNode;
};

/** The ids that tie a control to its hint and error. */
export function describe(id: string, { hint, error }: Pick<FieldProps, "hint" | "error">) {
  const ids = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean);
  return {
    "aria-describedby": ids.join(" ") || undefined,
    "aria-invalid": error ? true : undefined,
  } as const;
}

export function Hint({ id, children }: { id: string; children: ReactNode }) {
  return children ? (
    <span id={`${id}-hint`} className="aster-field__hint">
      {children}
    </span>
  ) : null;
}

export function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return children ? (
    <span id={`${id}-error`} className="aster-field__error">
      <Icon name="alert" />
      <span className="aster-vh">Error: </span>
      {children}
    </span>
  ) : null;
}
