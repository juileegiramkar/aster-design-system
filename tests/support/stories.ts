import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { expect, type Page } from "@playwright/test";
import { storybookUrl } from "./urls.ts";

export const themes = ["light", "dark"] as const;
export type Theme = (typeof themes)[number];
export type Story = { id: string; title: string; name: string; tags: string[] };

const index = path.resolve(import.meta.dirname, "../../packages/react/storybook-static/index.json");
if (!existsSync(index)) throw new Error("Storybook is not built. Run `npm run build` first.");

/** Every story in the built Storybook, so new ones are tested without being listed here. */
export const stories = Object.values(
  JSON.parse(readFileSync(index, "utf8")).entries as Record<string, Story & { type: string }>,
).filter((entry) => entry.type === "story");

/** Opens a story by itself and waits until it, and its play function, are done. */
export async function openStory(page: Page, id: string, theme: Theme = "light") {
  await page.goto(`${storybookUrl}/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`);
  await page.waitForFunction(
    () => {
      const preview = (
        window as unknown as { __STORYBOOK_PREVIEW__?: { currentRender?: { phase?: string } } }
      ).__STORYBOOK_PREVIEW__;
      return preview?.currentRender?.phase === "finished";
    },
    undefined,
    { timeout: 15_000 },
  );
  await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
  await page.evaluate(() => document.fonts.ready);
}
