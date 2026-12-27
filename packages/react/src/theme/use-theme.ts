"use client";

import { useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY } from "./theme-script.ts";

export type ThemePreference = "system" | "light" | "dark";

// <html data-theme> is the single source of truth: CSS reads it, and so does this hook.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function read(): ThemePreference {
  const theme = document.documentElement.dataset.theme;
  return theme === "light" || theme === "dark" ? theme : "system";
}

function write(preference: ThemePreference) {
  if (preference === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = preference;

  try {
    if (preference === "system") localStorage.removeItem(THEME_STORAGE_KEY);
    else localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    // Storage can be blocked. The theme still applies until the page is closed.
  }
}

/** The visitor's theme preference, and a function that changes and remembers it. */
export function useTheme() {
  return [useSyncExternalStore(subscribe, read, () => "system" as const), write] as const;
}
