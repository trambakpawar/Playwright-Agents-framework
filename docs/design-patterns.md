# Design patterns

The root [README](../README.md) is the primary learning and operating manual. This page maps
the requested patterns to the framework's concrete examples.

## Page Object Model

`src/pages/base/BasePage.ts` centralizes shared navigation. Application-specific pages under
`src/pages/application/` expose locators and actions. `src/pages/components/` contains reusable
UI components. Tests receive a `PageFactory` from the base fixture instead of constructing
page objects repeatedly.

## Factory

- `PageFactory` creates page objects around the current Playwright `Page`.
- `UserFactory` returns schema-validated Faker data and supports explicit overrides.
- `BrowserFactory` selects a Playwright browser type for standalone browser lifecycle use.

Normal tests should rely on Playwright's browser fixtures rather than manually creating a second
browser.

## Strategy

- `AuthenticationStrategy` lets a login page use a replaceable authentication behavior.
- `UserDataStrategy` supplies member or admin role data to `UserFactory`.
- `RetryStrategy` retries a specific operation only when its configured predicate allows it.

Use Playwright Test's own retry setting for test retries and flaky-test detection; the custom
retry helper is for an operation that needs a distinct policy.

## Builder

`TestDataBuilder` generates a Faker-backed user, applies fluent overrides such as `withName()`
or `withRole()`, and validates the finished object with `UserSchema` in `build()`.

```ts
import { TestDataBuilder } from '../src/builders/TestDataBuilder.js';

const user = new TestDataBuilder()
  .withName('Example Tester')
  .withEmail('tester@example.test')
  .withRole('admin')
  .build();
```

Builders and factories generate data only. They do not create or clean up remote backend
records.

## Keep patterns useful

Use a pattern when it makes a real variation, lifecycle, or repeated behavior easier to
understand. Keep simple scenario-only logic in the test instead of adding abstractions without
reuse.
