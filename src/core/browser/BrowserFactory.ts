import {
  chromium,
  firefox,
  webkit,
  type Browser,
  type BrowserType,
  type LaunchOptions,
} from '@playwright/test';

export type BrowserName = 'chromium' | 'firefox' | 'webkit';

const browserTypes: Record<BrowserName, BrowserType> = {
  chromium,
  firefox,
  webkit,
};

export class BrowserFactory {
  static launch(
    browserName: BrowserName = 'chromium',
    options: LaunchOptions = {},
  ): Promise<Browser> {
    return browserTypes[browserName].launch(options);
  }
}
