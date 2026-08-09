import { test } from "@playwright/test";
import { LoginPage } from "../../../src/page-objects/pmtool/login_page.ts";
import { pmtoolCredentials } from "../../../src/test-data/pmtool_credentials.ts";

test("Test Page Objects", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.openPmtool();
  await loginPage.typeUsername(pmtoolCredentials.username);
  await loginPage.typePassword(pmtoolCredentials.password);
  await loginPage.clickLogin();
});
