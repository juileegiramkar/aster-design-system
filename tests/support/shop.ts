import type { Page } from "@playwright/test";
import type { Theme } from "./stories.ts";
import { shopUrl } from "./urls.ts";

export const shopPages = [
  { name: "home", path: "/" },
  { name: "phones", path: "/phones" },
  { name: "phone", path: "/phones/orbit-5-max" },
  { name: "plans", path: "/plans" },
  { name: "checkout", path: "/checkout" },
  { name: "order-confirmed", path: "/order-confirmed" },
];

/** Opens a shop page with something in the cart, so checkout has an order to show. */
export async function openShop(page: Page, path: string, theme: Theme = "light") {
  await page.emulateMedia({ colorScheme: theme });
  await page.addInitScript(() => {
    const items = [
      { id: "1", phone: "orbit-5-max", color: "Violet", plan: "plus" },
      { id: "2", plan: "starter" },
    ];
    if (!sessionStorage.getItem("seeded")) localStorage.setItem("aster-cart", JSON.stringify(items));
    sessionStorage.setItem("seeded", "yes");
  });
  await page.goto(shopUrl + path);
  await page.getByRole("heading", { level: 1 }).waitFor();
  await page.evaluate(() => document.fonts.ready);
}
