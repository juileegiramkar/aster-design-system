import { expect, test } from "@playwright/test";
import { openShop, shopPages } from "../support/shop.ts";
import { themes } from "../support/stories.ts";
import { expectNoAxeViolations, expectReflow } from "./checks.ts";

for (const { name, path } of shopPages) {
  for (const theme of themes) {
    test(`${name} page, ${theme}`, async ({ page }) => {
      await openShop(page, path, theme);
      await expectNoAxeViolations(page);
      if (theme === "light") await expectReflow(page);
    });
  }

  // WCAG 2.4.7 and 2.4.11, tabbing backwards because that is when a sticky header gets in the way.
  test(`${name} page, focus is visible and not covered`, async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 500 });
    await openShop(page, path);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));

    const seen: string[] = [];
    for (let step = 0; step < 80; step++) {
      await page.keyboard.press("Shift+Tab");
      const focus = await page.evaluate(() => {
        const element = document.activeElement;
        if (!element || element === document.body) return null;

        const box = element.getBoundingClientRect();
        const onTop = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
        // The ring is on the element, or on the tile or segment that contains it.
        const ring = [element, element.closest("article, label")].some(
          (owner) => owner && getComputedStyle(owner).outlineStyle !== "none",
        );
        const label = (element.textContent || element.id || element.outerHTML).trim().slice(0, 60);
        return {
          label,
          ring,
          uncovered: Boolean(onTop && (element.contains(onTop) || onTop.contains(element))),
        };
      });
      if (!focus) break;
      seen.push(focus.label);
      expect.soft(focus.ring, `"${focus.label}" shows focus`).toBe(true);
      expect.soft(focus.uncovered, `"${focus.label}" is not covered`).toBe(true);
    }
    expect(seen).toContain("Skip to content");
  });
}
