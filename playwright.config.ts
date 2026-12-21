import { defineConfig, devices, type ReporterDescription } from '@playwright/test';
import { config } from './config/config.js';

const browserDevices = {
  chromium: devices['Desktop Chrome'],
  firefox: devices['Desktop Firefox'],
  webkit: devices['Desktop Safari'],
};

const reporters: ReporterDescription[] = [
  ['list'],
  ['html', { outputFolder: config.PLAYWRIGHT_REPORT_DIR, open: 'never' }],
  ['allure-playwright', { outputFolder: config.ALLURE_RESULTS_DIR }],
  ['junit', { outputFile: config.JUNIT_OUTPUT_FILE }],
];

if (process.env.CI) {
  reporters.push([
    'blob',
    {
      outputDir:
        process.env.BLOB_REPORT_DIR ?? `blob-report${config.SHARD_ID ? `-${config.SHARD_ID}` : ''}`,
    },
  ]);
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : config.PLAYWRIGHT_WORKERS,
  reporter: reporters,
  outputDir: process.env.PLAYWRIGHT_OUTPUT_DIR ?? 'test-results',
  expect: {
    timeout: 10_000,
  },
  use: {
    baseURL: config.BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: config.BROWSER,
      use: { ...browserDevices[config.BROWSER] },
    },
  ],
});
