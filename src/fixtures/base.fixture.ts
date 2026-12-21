import { expect, test as base } from '@playwright/test';
import type { Logger } from 'winston';
import { logger } from '../core/logger/logger.js';
import { PageFactory } from '../factories/PageFactory.js';

interface FrameworkFixtures {
  appLogger: Logger;
  pages: PageFactory;
}

export const test = base.extend<FrameworkFixtures>({
  appLogger: async ({ browserName }, use) => {
    await use(logger.child({ browser: browserName }));
  },
  pages: async ({ page }, use) => {
    await use(new PageFactory(page));
  },
});

export { expect };
