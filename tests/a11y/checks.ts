import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

const WCAG_22_AA = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"];

export async function expectNoAxeViolations(page: Page) {
  const { violations, incomplete } = await new AxeBuilder({ page })
    // Off by default in axe, though it is a level AA rule (2.5.8).
    .options({ rules: { "target-size": { enabled: true } } })
    .withTags(WCAG_22_AA)
    .analyze();

  const report = violations.flatMap(({ id, help, nodes }) =>
    nodes.map((node) => `${id}: ${help}\n  ${node.target.join(" ")}\n  ${node.failureSummary}`),
  );
  // Text in exactly its background color is "needs review" to axe, not a violation.
  const invisible = incomplete
    .filter((result) => result.id === "color-contrast")
    .flatMap((result) => result.nodes)
    .filter((node) => node.any.some((check) => check.data?.messageKey === "equalRatio"))
    .map((node) => `color-contrast: Text has the color of its background\n  ${node.target.join(" ")}`);
  report.push(...invisible);

  expect(report, report.join("\n\n")).toEqual([]);
}

/** WCAG 1.4.10: at 320px, which is 1280px at 400% zoom, nothing needs sideways scrolling. */
export async function expectReflow(page: Page) {
  await page.setViewportSize({ width: 320, height: 640 });
  // The page itself, and anything inside it that scrolls on its own, such as the cart drawer.
  const overflow = await page.evaluate(() => {
    const scrolls = (element: Element) => ["auto", "scroll"].includes(getComputedStyle(element).overflowX);
    const surfaces = [document.documentElement, ...[...document.body.querySelectorAll("*")].filter(scrolls)];
    return Math.max(...surfaces.map((surface) => surface.scrollWidth - surface.clientWidth));
  });
  expect(overflow, "pixels wider than a 320px screen").toBeLessThanOrEqual(0);
}
