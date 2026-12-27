import { expect, test } from "@playwright/test";
import { openShop, shopPages } from "../support/shop.ts";
import { themes } from "../support/stories.ts";

// These pages are built from the components, so a change that reaches them shows up here.
const sizes = { desktop: { width: 1280, height: 800 }, mobile: { width: 390, height: 844 } };

for (const { name, path } of shopPages) {
  for (const [width, viewport] of Object.entries(sizes)) {
    for (const theme of themes) {
      test(`${name}, ${width}, ${theme}`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await openShop(page, path, theme);
        await expect(page).toHaveScreenshot(["shop", `${name}-${width}-${theme}.png`], { fullPage: true });
      });
    }
  }
}
