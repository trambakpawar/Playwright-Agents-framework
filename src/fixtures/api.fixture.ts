import { expect, request as playwrightRequest, test as base } from '@playwright/test';
import type { APIRequestContext } from '@playwright/test';
import { config } from '../../config/config.js';
import { ApiClient } from '../api/clients/ApiClient.js';
import { logger } from '../core/logger/logger.js';

interface ApiFixtures {
  api: ApiClient;
}

export const test = base.extend<ApiFixtures>({
  api: async ({ browserName }, use) => {
    logger.debug('Creating API test context', { browser: browserName });
    const context: APIRequestContext = await playwrightRequest.newContext({
      baseURL: config.API_BASE_URL,
    });

    try {
      await use(new ApiClient(context));
    } finally {
      await context.dispose();
    }
  },
});

export { expect };
