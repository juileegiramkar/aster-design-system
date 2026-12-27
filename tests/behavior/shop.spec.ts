import { expect, test } from "@playwright/test";
import { shopUrl } from "../support/urls.ts";

test("buys a phone with a plan, from the listing to the confirmation", async ({ page }) => {
  await page.goto(`${shopUrl}/phones`);
  await page.getByRole("link", { name: "Orbit 5 Max" }).click();
  await page.getByRole("radio", { name: "Slate" }).check();
  await page.getByRole("radio", { name: "Unlimited Premium" }).check();
  await page.getByRole("button", { name: "Add to cart" }).click();

  const cart = page.getByRole("dialog", { name: "Your cart" });
  await expect(cart).toContainText("Slate, Unlimited Premium");
  await expect(cart).toContainText("You save $200");
  await cart.getByRole("button", { name: "Check out" }).click();

  await expect(page).toHaveURL(`${shopUrl}/checkout`);
  await page.getByLabel("Full name").fill("Ada Park");
  await page.getByRole("textbox", { name: "Email" }).fill("ada@example.com");
  await page.getByLabel("Street address").fill("12 Harbor Street");
  await page.getByLabel("City").fill("Oakland");
  await page.getByLabel("State").selectOption("California");
  await page.getByLabel("ZIP code").fill("94607");
  await page.getByLabel(/demo order/).check();
  await page.getByRole("button", { name: "Place order" }).click();

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Thank you, your order is placed");
  await expect(page.getByRole("button", { name: "Cart", exact: true })).toBeVisible();
});

test("follows the device's theme until the visitor picks one, then remembers it", async ({ page }) => {
  const canvas = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const [white, black] = ["rgb(255, 255, 255)", "rgb(15, 14, 21)"];

  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto(shopUrl);
  await expect.poll(canvas).toBe(black);

  await page.getByRole("radio", { name: "Light" }).check();
  await expect.poll(canvas).toBe(white);
  await page.reload();
  await expect(page.getByRole("radio", { name: "Light" })).toBeChecked();
  expect(await canvas()).toBe(white);

  await page.getByRole("radio", { name: "Auto" }).check();
  await expect.poll(canvas).toBe(black);
});
