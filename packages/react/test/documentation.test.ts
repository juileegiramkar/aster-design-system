import type { Meta } from "@storybook/react-vite";
import { describe, expect, test } from "vitest";
import type { Guidance } from "../.storybook/guidance.tsx";
import * as library from "../src/index.ts";

type StoriesFile = { default: Meta } & Record<string, unknown>;
const files = Object.values(import.meta.glob<StoriesFile>("../src/**/*.stories.tsx", { eager: true }));

const components = Object.entries(library).filter(
  ([name, value]) => typeof value === "function" && /^[A-Z]/.test(name),
);

describe.each(components)("%s", (_name, component) => {
  const file = files.find(
    ({ default: meta }) =>
      meta.component === component || Object.values(meta.subcomponents ?? {}).includes(component as never),
  );

  test("has a story", () => {
    expect(file).toBeDefined();
    expect(Object.keys(file!).length).toBeGreaterThan(1);
  });

  test("says when to use it, what to avoid and what it does for accessibility", () => {
    const guidance = file?.default.parameters?.guidance as Guidance | undefined;
    expect(guidance?.use).not.toHaveLength(0);
    expect(guidance?.avoid).not.toHaveLength(0);
    expect(guidance?.accessibility).not.toHaveLength(0);
  });
});
