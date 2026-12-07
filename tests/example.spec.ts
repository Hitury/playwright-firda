import { test, expect } from "@playwright/test";

const geldigAdres = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Deny" }).click();
});

test("e-maillinks op de contactpagina zijn geldig", async ({ page }) => {
  await page.goto("/contact");
  const links = await page.locator('a[href^="mailto:"]').all();
  for (const link of links) {
    const href = await link.getAttribute("href");
    const adres = href!.replace("mailto:", "");
    expect.soft(adres, `Link: ${href}`).toMatch(geldigAdres);
  }
  test.fail();
});
