import type { Locator, Page } from '@playwright/test';
import { BasePage } from '../base/BasePage.js';

export class ProfilePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get heading(): Locator {
    return this.getByRole('heading', { name: 'Profile' });
  }

  get emailInput(): Locator {
    return this.page.getByLabel('Email');
  }

  async open(): Promise<void> {
    await this.navigate('/profile');
  }
}
