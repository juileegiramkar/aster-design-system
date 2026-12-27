import { tokenNames } from "@aster/tokens";
import { describe, expect, test } from "vitest";

const files = Object.entries(
  import.meta.glob<string>("../src/**/*.css", { eager: true, query: "?raw", import: "default" }),
);

describe.each(files)("%s", (_path, css) => {
  test("takes every color from a token", () => {
    expect(css.match(/#[0-9a-f]{3,8}\b|\b(rgb|hsl|oklch)a?\(/gi)).toBeNull();
  });

  test("uses only tokens that exist", () => {
    const used = [...css.matchAll(/var\(--aster-([\w-]+)\)/g)].map((match) => match[1]);
    expect(used.filter((name) => !tokenNames.some((token) => token === name))).toEqual([]);
  });
});
