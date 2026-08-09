import { test } from "@playwright/test";
import { LoginPage } from "../../src/page-objects/pmtool/login_page.ts";
import { DashboardPage } from "../../src/page-objects/pmtool/dashboard_page.ts";
import { pmtoolCredentials } from "../../src/test-data/pmtool_credentials.ts";

test("PageObjects Exercise - Login and Logout", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.openPmtool();
  await loginPage.login(pmtoolCredentials.username, pmtoolCredentials.password);
  await dashboardPage.clickProfile();
  await dashboardPage.clickLogout();
});
