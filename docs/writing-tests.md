# Writing tests

The root [README](../README.md) is the primary manual. This page focuses on a small, runnable
pattern for browser tests and the framework fixtures.

## A first test

Place test files under `tests/smoke`, `tests/regression`, `tests/integration`, or `tests/api`.
Playwright discovers `*.spec.ts` files under `tests/`.

```ts
import { expect, test } from '@playwright/test';

test('shows a heading on a simple page', async ({ page }) => {
  await page.setContent('<main><h1>Welcome</h1></main>');
  await expect(page.getByRole('heading', { name: 'Welcome' })).toBeVisible();
});
```

Run the test with `npm test`; run a suite with `npm run test:smoke`,
`npm run test:regression`, `npm run test:integration`, or `npm run test:api`.

## Use the page fixture

Import from `src/fixtures/base.fixture.ts` when a test needs the injected `pages` factory or
`appLogger`:

```ts
import { expect, test } from '../../src/fixtures/base.fixture.js';

test('shows the login form', async ({ page, pages }) => {
  await page.setContent(`
    <form>
      <label>Email <input type="email" /></label>
      <label>Password <input type="password" /></label>
      <button>Sign in</button>
    </form>
  `);

  const login = pages.login();
  await expect(page.getByLabel('Email')).toBeVisible();
  await expect(login.errorMessage).toBeHidden();
});
```

The form above is local HTML to demonstrate the test structure. Replace it with navigation and
assertions for your own application. Page objects should encapsulate reusable locators/actions;
tests should keep scenario-specific outcomes and assertions.

## API tests

`src/fixtures/api.fixture.ts` injects an `api` client using `API_BASE_URL` and disposes its
request context after the test. Use it only after configuring a reachable API and defining the
appropriate response schema. The starter API test uses a local in-process HTTP server so it is
safe to run without a real backend.

## Reliability

- Prefer role and label locators.
- Use Playwright assertions, which wait for observable conditions.
- Avoid arbitrary `waitForTimeout` calls.
- Keep each test independent and use unique data for writes.
- Use Zod schemas to validate API responses.
- Use test-level Playwright retries in CI for flaky-test diagnosis; do not wrap every action in
  retries.

See the README for tags, browser selection, workers, sharding, reports, and debugging.
