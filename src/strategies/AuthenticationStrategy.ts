import type { Page } from '@playwright/test';

export interface Credentials {
  email: string;
  password: string;
}

export interface AuthenticationStrategy {
  authenticate(page: Page, credentials: Credentials): Promise<void>;
}

export class FormAuthenticationStrategy implements AuthenticationStrategy {
  async authenticate(page: Page, credentials: Credentials): Promise<void> {
    await page.getByLabel('Email').fill(credentials.email);
    await page.getByLabel('Password').fill(credentials.password);
    await page.getByRole('button', { name: 'Sign in' }).click();
  }
}
