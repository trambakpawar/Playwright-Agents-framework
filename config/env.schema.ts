import { z } from 'zod';

export const TestEnvironmentSchema = z.enum(['dev', 'qa', 'staging', 'production']);

export const EnvironmentSchema = z.object({
  TEST_ENV: TestEnvironmentSchema.default('dev'),
  ALLOW_PRODUCTION_TESTS: z
    .enum(['true', 'false'])
    .transform((value) => value === 'true')
    .default(false),
  BROWSER: z.enum(['chromium', 'firefox', 'webkit']).default('chromium'),
  BASE_URL: z.string().url(),
  API_BASE_URL: z.string().url(),
  LOG_LEVEL: z.enum(['error', 'warn', 'info', 'http', 'verbose', 'debug', 'silly']).default('info'),
  PLAYWRIGHT_WORKERS: z.coerce.number().int().positive().default(4),
  SHARD_ID: z.string().optional(),
  ALLURE_RESULTS_DIR: z.string().default('allure-results'),
  PLAYWRIGHT_REPORT_DIR: z.string().default('playwright-report'),
  JUNIT_OUTPUT_FILE: z.string().default('test-results/junit.xml'),
});

export type Environment = z.infer<typeof EnvironmentSchema>;
