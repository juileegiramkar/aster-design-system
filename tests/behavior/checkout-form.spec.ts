import { expect, test, type Page } from "@playwright/test";
import { openStory } from "../support/stories.ts";

const placeOrder = (page: Page) => page.getByRole("button", { name: "Place order" });
const summary = (page: Page) => page.getByRole("group", { name: "There is a problem" });

test("a failed submit leads to each problem, and fixing it clears the error", async ({ page }) => {
  await openStory(page, "checkout-checkoutform--default");
  await page.getByLabel("Full name").fill("Ada Park");
  await expect(summary(page)).toBeHidden();

  await placeOrder(page).press("Enter");
  await expect(summary(page)).toBeFocused();
  await expect(summary(page).getByRole("listitem")).toHaveCount(7);

  await summary(page)
    .getByRole("link", { name: /email address/ })
    .press("Enter");
  const email = page.getByRole("textbox", { name: "Email" });
  await expect(email).toBeFocused();
  await expect(email).toHaveAttribute("aria-invalid", "true");
  await expect(email).toHaveAccessibleDescription(/We send your order.*Error: Enter an email address/);

  await email.fill("ada@example.com");
  await expect(email).not.toHaveAttribute("aria-invalid");
  await expect(summary(page).getByRole("listitem")).toHaveCount(6);
});

test("asks for a billing address only when it is different", async ({ page }) => {
  await openStory(page, "checkout-checkoutform--filled");
  await expect(page.getByLabel("Street address")).toHaveCount(1);

  await page.getByLabel("Same as shipping address").uncheck();
  await page.getByLabel("I agree").check();
  await placeOrder(page).click();
  await expect(summary(page)).toContainText("Enter the billing street address");

  await page.getByLabel("Same as shipping address").check();
  await expect(summary(page)).toBeHidden();
});

test("sends once, however often the button is pressed", async ({ page }) => {
  await openStory(page, "checkout-checkoutform--filled");
  await page.getByLabel("I agree").check();
  await placeOrder(page).press("Enter");

  const sending = page.getByRole("button", { name: "Placing order…" });
  await expect(sending).toBeFocused();
  await expect(sending).toHaveAttribute("aria-disabled", "true");
  await sending.press("Enter");
  await expect(placeOrder(page)).toBeFocused();
  await expect(summary(page)).toBeHidden();
});

test("shows what the server rejected", async ({ page }) => {
  await openStory(page, "checkout-checkoutform--rejected-by-server");
  await expect(summary(page)).toBeFocused();
  await expect(summary(page)).toContainText("Your card was declined");
  await expect(page.getByLabel("Full name")).toHaveValue("Ada Park");
});

test("tells the browser what every personal field is for", async ({ page }) => {
  await openStory(page, "checkout-checkoutform--default");
  const purposes = await page
    .locator("input:not([type=checkbox], [type=radio]), select")
    .evaluateAll((fields) => fields.map((field) => field.getAttribute("autocomplete")));
  expect(purposes).toEqual([
    "name",
    "email",
    "shipping address-line1",
    "shipping address-line2",
    "shipping address-level2",
    "shipping address-level1",
    "shipping postal-code",
  ]);
});
