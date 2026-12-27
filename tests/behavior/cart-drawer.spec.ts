import { expect, test } from "@playwright/test";
import { openStory } from "../support/stories.ts";

test.beforeEach(async ({ page }) => {
  await openStory(page, "cart-cartdrawer--closed");
  await page.getByRole("button", { name: "Open cart" }).press("Enter");
  await expect(page.getByRole("dialog", { name: "Your cart" })).toBeVisible();
});

test("keeps focus inside, and gives it back on Escape", async ({ page }) => {
  for (let step = 0; step < 12; step++) {
    await page.keyboard.press("Tab");
    // The browser's own controls may take a turn, which shows up as <body>.
    const outside = await page.evaluate(
      () => document.activeElement !== document.body && !document.activeElement?.closest("dialog"),
    );
    expect(outside).toBe(false);
  }

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page.getByRole("button", { name: "Open cart" })).toBeFocused();
});

test("opens again after each way of closing it", async ({ page }) => {
  const drawer = page.getByRole("dialog");
  const open = page.getByRole("button", { name: "Open cart" });

  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();
  await open.click();

  await drawer.getByRole("button", { name: "Close cart" }).click();
  await expect(drawer).toBeHidden();
  await open.click();

  await page.mouse.click(20, 300);
  await expect(drawer).toBeHidden();
  await open.click();
  await expect(drawer).toBeVisible();
});

test("stays open when a drag that starts inside ends outside", async ({ page }) => {
  await page.getByRole("heading", { name: "Orbit 5 Max" }).hover();
  await page.mouse.down();
  await page.mouse.move(20, 300);
  await page.mouse.up();
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("moves focus to the title and says what was removed", async ({ page }) => {
  await page.getByRole("button", { name: "Remove Orbit 5 Max" }).press("Enter");
  await expect(page.getByRole("status").filter({ hasText: "Orbit 5 Max removed" })).toBeAttached();
  await expect(page.getByRole("heading", { name: "Your cart" })).toBeFocused();

  await page.getByRole("button", { name: "Remove USB-C charger" }).press("Enter");
  await expect(page.getByText("Your cart is empty.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Your cart" })).toBeFocused();
});

test("changes a quantity, and keeps focus at the limit", async ({ page }) => {
  const quantity = page.getByRole("group", { name: "Quantity of USB-C charger" });
  const decrease = quantity.getByRole("button", { name: "Decrease" });

  await quantity.getByRole("button", { name: "Increase" }).press("Enter");
  await expect(quantity.getByRole("status")).toHaveText("2");
  await expect(page.getByText("$657")).toBeVisible();

  await decrease.press("Enter");
  await decrease.press("Enter");
  await expect(quantity.getByRole("status")).toHaveText("1");
  await expect(decrease).toBeFocused();
});
