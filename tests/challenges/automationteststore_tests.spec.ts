import { test } from "@playwright/test";

test("First test to store", async ({ page }) => {
  await page.goto(
    "https://automationteststore.com/index.php?rt=account/create ",
  );
  await page.locator("//input[@id='AccountFrm_firstname']").fill("Sabuela");
  await page.locator("//input[@id='AccountFrm_lastname']").fill("Sanchez");
  await page.locator("//button[normalize-space()='Continue']").click();
});
