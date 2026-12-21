import type { Locator, Page } from '@playwright/test';
import {
  FormAuthenticationStrategy,
  type AuthenticationStrategy,
  type Credentials,
} from '../../strategies/AuthenticationStrategy.js';
import { BasePage } from '../base/BasePage.js';

export class LoginPage extends BasePage {
  private readonly authentication: AuthenticationStrategy;

  constructor(
    page: Page,
    authentication: AuthenticationStrategy = new FormAuthenticationStrategy(),
  ) {
    super(page);
    this.authentication = authentication;
  }

  get errorMessage(): Locator {
    return this.page.getByRole('alert');
  }

  async open(): Promise<void> {
    await this.navigate('/login');
  }

  async login(credentials: Credentials): Promise<void> {
    await this.authentication.authenticate(this.page, credentials);
  }
}
