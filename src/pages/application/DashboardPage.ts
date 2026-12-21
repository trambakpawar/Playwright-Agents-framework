import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../base/BasePage.js';
import { NavigationMenu } from '../components/NavigationMenu.js';

export class DashboardPage extends BasePage {
  readonly navigation: NavigationMenu;

  constructor(page: Page) {
    super(page);
    this.navigation = new NavigationMenu(page);
  }

  get heading(): Locator {
    return this.getByRole('heading', { name: 'Dashboard' });
  }

  async open(): Promise<void> {
    await this.navigate('/dashboard');
  }
}
