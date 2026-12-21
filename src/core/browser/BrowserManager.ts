import type { Browser, BrowserContext, Page } from '@playwright/test';
import { BrowserFactory, type BrowserName } from './BrowserFactory.js';

export class BrowserManager {
  private browser: Browser | undefined;
  private readonly browserName: BrowserName;
  private readonly headless: boolean;

  constructor(browserName: BrowserName = 'chromium', headless = true) {
    this.browserName = browserName;
    this.headless = headless;
  }

  async start(): Promise<Browser> {
    this.browser ??= await BrowserFactory.launch(this.browserName, { headless: this.headless });
    return this.browser;
  }

  async newContext(): Promise<BrowserContext> {
    return (await this.getBrowser()).newContext();
  }

  async newPage(): Promise<Page> {
    return (await this.newContext()).newPage();
  }

  async close(): Promise<void> {
    const browser = this.browser;
    this.browser = undefined;
    await browser?.close();
  }

  private async getBrowser(): Promise<Browser> {
    if (!this.browser) {
      throw new Error('BrowserManager has not been started. Call start() first.');
    }

    return this.browser;
  }
}
