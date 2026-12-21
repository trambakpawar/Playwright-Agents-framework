# Design patterns

- **Page Object Model:** `src/pages/application` groups UI locators and actions by page;
  `BasePage` centralizes shared navigation.
- **Factory:** `PageFactory`, `UserFactory`, and `BrowserFactory` create consistently configured
  test objects and browser instances.
- **Strategy:** `AuthenticationStrategy` allows an authentication implementation to be selected
  without coupling the login page to the algorithm. `UserDataStrategy` generates different
  user roles; `RetryStrategy` encapsulates explicit retry rules.
- **Builder:** `TestDataBuilder` offers fluent overrides and validates the completed user with
  Zod before returning it.

Prefer these patterns only where they isolate a real variation or lifecycle. Keep test-specific
behavior close to the test rather than adding abstractions without reuse.
