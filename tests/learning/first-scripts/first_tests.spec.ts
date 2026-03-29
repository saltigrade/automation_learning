import { test } from "@playwright/test";

test("First test", async ({ page }) => {
  // async - asynchronní operace, vrací slib aka Promise = objekt, který reprezentuje výsledek asynchronní operace
  // await - před výrazem, který vrací Promise, počká, až se dokončí/zamítne Promise
  // page.goto() - na otevření stránky
  await page.goto("https://tredgate.com/pmtool/");
  await page.locator("#username").fill("pw_academy");
  await page.locator("#password").fill("Playwright321!");
  await page.locator(".btn").click();
});
