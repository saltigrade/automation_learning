import { test } from "@playwright/test";
import { LoginPage } from "../../../src/page-objects/pmtool/login_page.ts";

test("Test Page Objects", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.openPmtool();
  await loginPage.typeUsername("pw_skoleni");
  await loginPage.typePassword("TEG2023");
  await loginPage.clickLogin();
});
