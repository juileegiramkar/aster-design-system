import { expect, test } from "@playwright/test";
import { openStory, stories, themes } from "../support/stories.ts";

const sizes = { desktop: { width: 1024, height: 720 }, mobile: { width: 390, height: 844 } };

for (const story of stories) {
  const widths = story.tags.includes("mobile") ? (["desktop", "mobile"] as const) : (["desktop"] as const);
  for (const width of widths) {
    for (const theme of themes) {
      const name = [story.id, width === "mobile" && "mobile", theme].filter(Boolean).join("-");
      test(name, async ({ page }) => {
        await page.setViewportSize(sizes[width]);
        await openStory(page, story.id, theme);
        const target = story.tags.includes("modal") ? page : page.locator("#storybook-root");
        await expect(target).toHaveScreenshot(["stories", `${name}.png`]);
      });
    }
  }
}
