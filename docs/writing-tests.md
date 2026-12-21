# Writing tests

Place tests under `tests/smoke`, `tests/regression`, `tests/integration`, or `tests/api`. Import
the `test` and `expect` exports from `src/fixtures/base.fixture.ts` for page-object fixtures;
use `src/fixtures/api.fixture.ts` when an API test needs the configured API client.

```ts
import { test, expect } from '../../src/fixtures/base.fixture.js';

test('example page behavior', async ({ page, pages }) => {
  const login = pages.login();
  await login.open();
  await login.login({ email: 'tester@example.test', password: 'test-only-password' });
  await expect(login.errorMessage).toBeVisible();
});
```

Replace the example credentials and expected application behavior with values appropriate to
your own test application. Prefer role/label locators and assertions that wait for an observable
state; avoid fixed sleeps. Keep test data isolated and validate API responses with Zod schemas.
