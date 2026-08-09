import { type Locator, type Page } from "@playwright/test";

export class DashboardPage {
  private readonly profileButton: Locator;
  private readonly logoutButton: Locator;
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
    this.profileButton = page.locator("#user_dropdown");
    this.logoutButton = page.locator("#logout");
  }

  async clickProfile() {
    await this.profileButton.click();
  }

  async clickLogout() {
    await this.logoutButton.click();
  }
}
