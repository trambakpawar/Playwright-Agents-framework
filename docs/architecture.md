# Architecture

The framework separates configuration, browser/test infrastructure, application-facing page
objects, API services, data generation, and test scenarios.

```text
tests -> fixtures -> pages / API services -> Playwright
                   -> factories / builders / strategies -> schemas
config -> Zod-validated environment
core -> browser lifecycle, Winston logger, shared errors
```

Tests should express user or API behavior and avoid owning browser setup, request construction,
or data validation. Fixtures assemble reusable dependencies. Page objects and API services own
interaction details. Factories, builders, and strategies supply scenario-specific data and
behavior.

The Playwright Test runner owns browsers in normal suites. `BrowserManager` is available for
standalone scripts or specialized integration work; do not create a second browser lifecycle
inside ordinary tests.
