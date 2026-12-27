import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";

type Token = { name: string; value: string };
const file = path.resolve(import.meta.dirname, "../dist/tokens.json");
const themes = JSON.parse(readFileSync(file, "utf8")) as Record<"light" | "dark", Token[]>;

function luminance(hex: string) {
  const channel = (start: number) => {
    const c = parseInt(hex.slice(start, start + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

function contrast(a: string, b: string) {
  const [first, second] = [luminance(a), luminance(b)];
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

const backgrounds = ["canvas", "surface", "raised"];

// WCAG 1.4.3: text needs 4.5:1.
const text: [string, string][] = [
  ...["ink", "muted", "link", "success", "danger"].flatMap((fg) =>
    backgrounds.map((bg): [string, string] => [fg, bg]),
  ),
  ["on-brand", "brand"],
  ["on-brand", "brand-hover"],
  ["on-brand-soft", "brand-soft"],
  ["on-deal", "deal"],
  ["on-deal-soft", "deal-soft"],
  ["success", "success-soft"],
  ["ink", "success-soft"],
  ["danger", "danger-soft"],
  ["ink", "danger-soft"],
];

// WCAG 1.4.11: control edges and focus rings need 3:1.
const nonText: [string, string][] = ["control", "brand", "focus", "danger"].flatMap((fg) =>
  backgrounds.map((bg): [string, string] => [fg, bg]),
);

describe.each(["light", "dark"] as const)("%s theme", (theme) => {
  const value = (name: string) => {
    const token = themes[theme].find((t) => t.name === `color-${name}`);
    if (!token) throw new Error(`No token color-${name}`);
    return token.value;
  };

  test.each(text)("%s text on %s is at least 4.5:1", (fg, bg) => {
    expect(contrast(value(fg), value(bg))).toBeGreaterThanOrEqual(4.5);
  });

  test.each(nonText)("%s edge on %s is at least 3:1", (fg, bg) => {
    expect(contrast(value(fg), value(bg))).toBeGreaterThanOrEqual(3);
  });
});
