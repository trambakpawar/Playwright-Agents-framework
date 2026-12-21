import dotenv from 'dotenv';
import path from 'node:path';
import { EnvironmentSchema, TestEnvironmentSchema } from './env.schema.js';

dotenv.config();

const testEnvironment = TestEnvironmentSchema.parse(process.env.TEST_ENV ?? 'dev');
dotenv.config({
  path: path.resolve(process.cwd(), 'config', 'environments', `${testEnvironment}.env`),
});

const environment = EnvironmentSchema.parse({
  ...process.env,
  TEST_ENV: testEnvironment,
});

if (environment.TEST_ENV === 'production' && !environment.ALLOW_PRODUCTION_TESTS) {
  throw new Error(
    'Production tests are disabled. Set ALLOW_PRODUCTION_TESTS=true to opt in explicitly.',
  );
}

export const config = environment;
