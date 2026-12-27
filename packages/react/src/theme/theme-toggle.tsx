"use client";

import { useId } from "react";
import { cx } from "../foundations/cx.ts";
import { useTheme, type ThemePreference } from "./use-theme.ts";

const options: { value: ThemePreference; label: string }[] = [
  { value: "system", label: "Auto" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

/** Lets visitors pick light or dark, or follow their device. The choice is remembered. */
export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useTheme();
  const name = useId();

  return (
    <fieldset className={cx("aster-theme-toggle", className)}>
      <legend className="aster-vh">Theme</legend>
      {options.map((option) => (
        <label key={option.value} className="aster-theme-toggle__option">
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={theme === option.value}
            onChange={() => setTheme(option.value)}
            className="aster-theme-toggle__input"
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}
