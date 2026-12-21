import type { Locator, Page } from '@playwright/test';

export class NavigationMenu {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  get dashboardLink(): Locator {
    return this.page.getByRole('link', { name: 'Dashboard' });
  }

  get profileLink(): Locator {
    return this.page.getByRole('link', { name: 'Profile' });
  }
}
