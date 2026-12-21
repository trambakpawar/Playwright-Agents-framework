import type { Page } from '@playwright/test';
import { DashboardPage } from '../pages/application/DashboardPage.js';
import { LoginPage } from '../pages/application/LoginPage.js';
import { ProfilePage } from '../pages/application/ProfilePage.js';

export class PageFactory {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  login(): LoginPage {
    return new LoginPage(this.page);
  }

  dashboard(): DashboardPage {
    return new DashboardPage(this.page);
  }

  profile(): ProfilePage {
    return new ProfilePage(this.page);
  }
}
