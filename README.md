# Playwright API Automation Framework

A TypeScript framework for browser and API automation using Playwright Test. It provides
layered fixtures, page objects, API clients, Zod-validated configuration and test data,
reporting, CI pipelines, and Playwright's MCP and test agents.

Use this README as the project's learning and operating manual. It starts with setup and builds
up to running the suites and pipelines. The URLs shipped with the starter are reserved `.invalid`
examples; configure a real test environment before testing your application.

## Contents

1. [Introduction](#1-introduction)
2. [Architecture](#2-architecture)
3. [Prerequisites](#3-prerequisites)
4. [Installation](#4-installation)
5. [First execution](#5-first-execution)
6. [Writing tests](#6-writing-tests)
7. [Page Object Model (POM)](#7-page-object-model-pom)
8. [Design patterns](#8-design-patterns)
9. [Fixtures](#9-fixtures)
10. [Test data](#10-test-data)
11. [Environment](#11-environment)
12. [Execution](#12-execution)
13. [Reporting](#13-reporting)
14. [Debugging](#14-debugging)
15. [Retry strategy](#15-retry-strategy)
16. [CI/CD](#16-cicd)
17. [Git workflow: from clone to push](#17-git-workflow-from-clone-to-push)
18. [Distributed execution](#18-distributed-execution)
19. [AI automation](#19-ai-automation)
20. [Troubleshooting](#20-troubleshooting)
21. [Best practices](#21-best-practices)
22. [FAQ](#22-faq)

## 1. Introduction

This repository is a TypeScript starter framework for browser and API automation. It combines
Playwright Test with reusable fixtures, page objects, API clients, validated environment
configuration, test-data helpers, reporting, and CI examples.

The goal is to make tests readable and repeatable: a test describes what a user or API client
does, while shared framework code handles setup, interaction patterns, and validation. Connect
the framework to your own test application before adding real application checks.

## 2. Architecture

The test layer depends on fixtures. Fixtures provide page objects or API clients, which use the
page, browser, and request abstractions from Playwright. Configuration and data schemas are
shared across these layers.

### Test execution flow

```mermaid
flowchart TD
    Test["Test case"] --> Runner["Playwright Test runner"]
    Config["dotenv environment + Zod validation"] --> Runner
    Runner --> Fixture{"Fixture"}
    Fixture -->|Browser test| PageFactory["Page factory"]
    PageFactory --> POM["Page objects + reusable components"]
    POM --> Browser["Playwright browser / page"]
    Browser --> WebApp["Web application"]
    Fixture -->|API test| ApiFixture["API fixture"]
    ApiFixture --> Client["API client + service"]
    Client --> Request["Playwright API request"]
    Request --> Api["Application API"]
    WebApp --> Assertions["Assertions and test result"]
    Api --> Assertions
    Assertions --> Runner
    Runner --> Reports["HTML, Allure, JUnit, traces, screenshots"]
```

### Framework component diagram

```mermaid
flowchart TB
    subgraph Tests["Test layer"]
        BrowserTests["Smoke / regression / integration tests"]
        ApiTests["API tests"]
    end

    subgraph Injection["Fixture layer"]
        BaseFixture["Base fixture: page objects + logger"]
        ApiFixture["API fixture: request lifecycle"]
    end

    subgraph Application["Application interaction layer"]
        Pages["POM pages"]
        Components["Reusable UI components"]
        ApiClient["API clients"]
        Services["API services"]
    end

    subgraph Shared["Shared framework"]
        Config["dotenv + Zod configuration"]
        Data["Faker + factories + builders + schemas"]
        Core["Browser factory / manager + Winston logger + utilities"]
        Strategies["Authentication and retry strategies"]
    end

    BrowserTests --> BaseFixture
    ApiTests --> ApiFixture
    BaseFixture --> Pages
    Pages --> Components
    ApiFixture --> ApiClient
    ApiClient --> Services
    Pages --> Core
    BaseFixture --> Data
    ApiTests --> Data
    Pages --> Strategies
    BaseFixture --> Config
    ApiFixture --> Config
```

GitHub Actions and Jenkins start the runner; Playwright workers and shards distribute tests.
The Playwright MCP servers and planner, generator, and healer agents support test exploration
and authoring. They assist development but are not part of a test's runtime dependency chain.

```text
config/                  Environment schema and dev/QA/staging/production defaults
src/
  api/                   API clients and services
  builders/              Fluent test-data builders
  core/                  Browser factory/manager, config, logger, errors, utilities
  data/                  Data schemas and test-data location
  factories/             User, page, and browser factories
  fixtures/              Playwright dependency injection and lifecycle hooks
  pages/                 Base page, application pages, reusable components
  strategies/            Authentication, user-data, and retry strategies
tests/
  api/                   API tests
  deployment/            Deployment availability check
  integration/           Integration-level framework tests
  regression/            Regression examples
  smoke/                 Fast smoke examples
docs/                    Supporting architecture and topic-specific guides
scripts/                 Cleanup and report generation
```

See [docs/architecture.md](docs/architecture.md) for the layer boundaries.

## 3. Prerequisites

- **Node.js 22.18 or newer** and npm.
- **Git** to clone and manage the repository.
- **VS Code** is recommended for TypeScript development and the configured MCP servers.
- A test application and API endpoint are needed for application-specific tests. The built-in
  examples use a local page or an in-process test server and do not require a live application.

## 4. Installation

Clone the repository and install the locked dependencies:

```bash
git clone https://github.com/trambak1912/AIPlaywright.git
cd AIPlaywright
npm ci
cp .env.example .env
npx playwright install chromium
```

Edit `.env` and set `BASE_URL` and `API_BASE_URL` to a non-production test environment. Keep
credentials in `.env` or CI secrets; `.env` is ignored by Git. Never commit passwords, tokens,
or production credentials.

For Firefox and WebKit locally, install the additional browser binaries:

```bash
npx playwright install firefox webkit
```

## 5. First execution

Run the beginner smoke suite:

```bash
npm run test:smoke
```

Run all suites:

```bash
npm test
```

The starter smoke test creates a small form in the browser and verifies the validation message.
It demonstrates the test fixture and login page object without making a network request. The
deployment availability test is skipped unless `RUN_DEPLOYMENT_SMOKE=true` is set; the
deployment pipeline sets it and provides the target URL.

To run that check locally, explicitly enable it and provide a reachable URL:

```bash
RUN_DEPLOYMENT_SMOKE=true \
BASE_URL=https://your-test-app.example \
API_BASE_URL=https://your-test-api.example \
npm run test:deployment
```

## 6. Writing tests

Create a `.spec.ts` file under the suite that best describes its purpose. Use Playwright's
`test` and `expect`, then write steps in the order a tester would perform them.

```ts
import { expect, test } from '@playwright/test';

test('shows a heading on a simple page', async ({ page }) => {
  await page.setContent('<main><h1>Welcome</h1></main>');
  await expect(page.getByRole('heading', { name: 'Welcome' })).toBeVisible();
});
```

For application tests, prefer the extended fixture and page objects:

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

Adapt the sample markup and assertions to your actual application. Use accessible roles and
labels, assert observable outcomes, and avoid arbitrary sleeps. More examples are in
[docs/writing-tests.md](docs/writing-tests.md).

## 7. Page Object Model (POM)

A page object keeps a page's locators and actions together so tests do not repeat selector
details. The framework's [`BasePage`](src/pages/base/BasePage.ts) contains shared navigation;
[`LoginPage`](src/pages/application/LoginPage.ts),
[`DashboardPage`](src/pages/application/DashboardPage.ts), and
[`ProfilePage`](src/pages/application/ProfilePage.ts) show application page objects.

The `PageFactory` constructs these page objects for the current Playwright page:

```ts
const login = pages.login();
await login.open();
await login.login({ email: 'tester@example.test', password: 'test-only-password' });
```

Add a page object when a page's interactions are reused or complex. Keep scenario-specific
assertions in tests unless they express a reusable page-level behavior.

## 8. Design patterns

- **POM:** groups locators and actions by page.
- **Factory:** creates configured objects, such as `pages.login()` or `UserFactory.create()`.
- **Strategy:** swaps behavior, for example form authentication or member/admin test data.
- **Builder:** creates test data with readable, chainable overrides before validating it.

Examples live in `src/pages/`, `src/factories/`, `src/strategies/`, and
[`TestDataBuilder`](src/builders/TestDataBuilder.ts). These patterns are helpers, not
requirements for every test; avoid adding abstractions without a clear reuse or variation.
See [docs/design-patterns.md](docs/design-patterns.md) for additional guidance.

## 9. Fixtures

Playwright fixtures are dependency injection: a test asks for a named dependency in its
callback, and Playwright creates it before the test and cleans it up afterward.

- [`base.fixture.ts`](src/fixtures/base.fixture.ts) provides `pages` and a test-scoped logger.
- [`api.fixture.ts`](src/fixtures/api.fixture.ts) creates an API request context and disposes
  it in a `finally` block.

Import `test` and `expect` from the framework fixture when you need its extra dependencies:

```ts
import { test, expect } from '../../src/fixtures/base.fixture.js';

test('uses injected pages', async ({ page, pages, appLogger }) => {
  appLogger.info('Starting page test');
  await page.setContent('<h1>Example</h1>');
  await expect(page.getByRole('heading', { name: 'Example' })).toBeVisible();
});
```

Use the API fixture when a test needs `api`; its request context is disposed after use. Avoid
manually launching a second browser in normal Playwright tests—the runner owns that lifecycle.

## 10. Test data

`TestDataBuilder` uses Faker to create a fresh user and validates it with Zod when `build()` is
called. `UserFactory` offers convenient defaults and overrides:

```ts
import { UserFactory } from '../../src/factories/UserFactory.js';
import { AdminUserStrategy } from '../../src/strategies/UserDataStrategy.js';

const member = UserFactory.create();
const admin = UserFactory.create(new AdminUserStrategy());
const namedUser = UserFactory.from({ name: 'Example Tester' });
```

Use unique generated values where tests create records. Keep fixed fixtures in
`src/data/test-data/` only when a scenario needs stable data. The factory creates data; it does
not automatically insert it into a backend or clean up remote records.

## 11. Environment

Set `TEST_ENV` to `dev`, `qa`, `staging`, or `production` to load
`config/environments/<name>.env`. The Zod schema in `config/env.schema.ts` validates URLs,
browser names, log levels, and worker counts. Process variables and values already loaded from
`.env` take precedence over environment-file defaults.

Common settings:

| Variable                 | Purpose                                                     |
| ------------------------ | ----------------------------------------------------------- |
| `TEST_ENV`               | Selects the environment file; defaults to `dev`             |
| `BASE_URL`               | Web application URL                                         |
| `API_BASE_URL`           | API URL                                                     |
| `BROWSER`                | `chromium`, `firefox`, or `webkit`                          |
| `PLAYWRIGHT_WORKERS`     | Local worker count                                          |
| `LOG_LEVEL`              | Winston log verbosity                                       |
| `ALLOW_PRODUCTION_TESTS` | Must be `true` to opt in to production; default is disabled |

The checked-in environment URLs use `.invalid` and are not real services. Set real test
environment URLs before running application tests. Prefer not to run destructive tests against
production, even when the explicit guard is enabled.

## 12. Execution

Run one suite with the provided scripts:

```bash
npm run test:smoke
npm run test:regression
npm run test:integration
npm run test:api
```

Select one browser locally:

```bash
BROWSER=firefox npm test
```

Tag an individual test and select it with Playwright's grep option:

```ts
test('a tagged scenario', { tag: '@smoke' }, async ({ page }) => {
  await page.goto('/');
});
```

```bash
npx playwright test --grep @smoke
```

Playwright runs tests in parallel workers. Local workers default to `PLAYWRIGHT_WORKERS` (4 in
the sample environment); CI uses two workers per job. A shard runs part of the selected suite:

```bash
npm test -- --shard=1/3
npm test -- --shard=2/3
npm test -- --shard=3/3
```

Use the same test selection and shard count for every shard in a run.

## 13. Reporting

The Playwright configuration writes:

- **HTML:** `playwright-report/`; open it with `npx playwright show-report`.
- **Allure results:** `allure-results/`; generate and open the report with:

  ```bash
  npm run allure:generate
  npm run allure:open
  ```

- **JUnit XML:** `test-results/junit.xml` for CI ingestion.
- **Blob reports:** CI shard output used to merge browser/shard runs into one HTML report.

CI uploads reports and test-result artifacts, including artifacts from failed runs. Allure's
report generation requires its Java runtime; GitHub workflows install Java for that step.

## 14. Debugging

Winston logs are written to the test process's console. Playwright captures a screenshot on
failure and a trace on the first retry; retained output is under `test-results/`.

Open a trace archive with:

```bash
npx playwright show-trace path/to/trace.zip
```

The trace viewer lets you inspect actions, snapshots, network activity, and timing. For local
interactive debugging, use `npm run test:ui` or:

```bash
npx playwright test --debug
```

Do not log passwords, tokens, or other sensitive values.

## 15. Retry strategy

Playwright retries are disabled locally and set to two in CI. A test that passes after a retry is
reported as flaky by Playwright, so review the retry result instead of treating it as a clean
first-pass success.

[`RetryStrategy`](src/strategies/RetryStrategy.ts) is a separate helper for retrying
individual operations with an explicit predicate, maximum attempts, and delay. Prefer the
Playwright runner's test-level retries for flaky test diagnosis; do not wrap every test action in
automatic retries because that can hide real failures.

## 16. CI/CD

GitHub Actions workflows:

- [`smoke.yml`](.github/workflows/smoke.yml) validates pull requests.
- [`deployment-smoke.yml`](.github/workflows/deployment-smoke.yml) checks a successful
  deployment's environment URL, or a URL supplied on manual dispatch.
- [`regression.yml`](.github/workflows/regression.yml) runs a 3-shard by 3-browser matrix on
  pushes and can be called by another workflow.
- [`scheduled-tests.yml`](.github/workflows/scheduled-tests.yml) starts that regression
  matrix nightly.

The deployment workflow can use the `API_BASE_URL` repository variable if the API URL differs
from the deployment's web URL. It sets `RUN_DEPLOYMENT_SMOKE=true`, making the availability
test run instead of skip.

The [Jenkinsfile](Jenkinsfile) runs a nightly matrix and archives reports. Jenkins needs a
NodeJS tool named `Node 22` and the Allure Jenkins plugin/command-line setup. Configure a
multibranch pipeline or equivalent if Jenkins should validate pull requests.

## 17. Git workflow: from clone to push

This project uses a simple feature-branch workflow: clone the repository, create a branch, make
and verify changes, commit them, then push the branch and open a pull request.

```mermaid
flowchart LR
    Clone["Clone repository"] --> Branch["Create feature branch"]
    Branch --> Change["Edit files"]
    Change --> Check["Run tests and inspect changes"]
    Check --> Stage["Stage intended files"]
    Stage --> Commit["Commit"]
    Commit --> Push["Push branch"]
    Push --> PR["Open pull request"]
    PR --> CI["Review CI checks"]
    CI --> Merge["Merge after approval"]
```

### Start from a fresh clone

```bash
git clone https://github.com/trambak1912/AIPlaywright.git
cd AIPlaywright
git switch -c docs/update-framework-manual
```

Choose a short branch name that describes your work, such as `feature/login-tests` or
`docs/update-framework-manual`.

### Review and commit changes

After editing files, check the working tree and run the relevant project checks:

```bash
git status --short
npm run typecheck
npm run lint
npm run format:check
npm test
```

Stage only the files you intend to include. For the README and supporting documentation:

```bash
git add README.md docs/
git diff --cached --check
git diff --cached
git commit -m "docs: update framework manual"
```

Review the staged diff before committing. Avoid `git add .` when the working tree may contain
unrelated or generated files.

### Push and open a pull request

```bash
git push -u origin docs/update-framework-manual
```

The `-u` option sets the upstream branch, so later updates can usually be pushed with `git push`.
Open a pull request from the pushed branch to `main` on GitHub, review the CI checks and
feedback, then merge after approval.

If you are working in an existing clone, first run `git status --short` and create a branch
with `git switch -c <branch-name>` before staging. Do not initialize a second Git repository
inside this project.

## 18. Distributed execution

Sharding divides one test selection into independent partitions; it does not itself create
machines. GitHub Actions runs each browser/shard matrix combination as a separate hosted job
(nine combinations total). Playwright workers run in parallel inside each job. Jenkins also
defines the browser/shard matrix; its actual machine distribution depends on available Jenkins
agents and executors.

Each CI job writes to separate result directories to avoid collisions. GitHub Actions uploads
the blob results and merges them into a combined Playwright HTML report.

## 19. AI automation

The workspace MCP configuration in `.vscode/mcp.json` defines:

- `playwright`: browser interaction through Playwright MCP.
- `playwright-test`: Playwright Test planning and generation tools.

The generated agents in `.github/agents/` provide three workflows:

- **Planner:** explores an app and creates a test plan.
- **Generator:** turns a plan into Playwright tests.
- **Healer:** investigates and proposes fixes for failing tests.

Use a non-production environment, provide a useful seed test, and review generated tests and
patches before merging. Regenerate the definitions after Playwright upgrades with:

```bash
npx playwright init-agents --loop=vscode
```

## 20. Troubleshooting

| Problem                               | What to check                                                                                   |
| ------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `npm ci` fails                        | Confirm Node/npm versions and that `package-lock.json` matches `package.json`.                  |
| Browser executable missing            | Run `npx playwright install chromium` (or install the selected browser).                        |
| Invalid URL/config error              | Check `TEST_ENV`, `BASE_URL`, and `API_BASE_URL`; the `.invalid` defaults are placeholders.     |
| Deployment test skipped               | Set `RUN_DEPLOYMENT_SMOKE=true`; the GitHub deployment workflow sets it automatically.          |
| Deployment test cannot navigate       | Confirm the deployment URL is reachable from the runner and returns a successful HTTP response. |
| No Allure report                      | Run tests first, check that `allure-results/` exists, and verify Java is installed.             |
| Tests fail only in CI                 | Inspect retry results, screenshots, traces, environment variables, and browser installation.    |
| MCP server does not appear in VS Code | Reload the workspace and confirm the MCP server commands resolve with `npx`.                    |
| Production run is blocked             | Production tests are intentionally disabled unless `ALLOW_PRODUCTION_TESTS=true`.               |

## 21. Best practices

- Write one clear behavior per test and use descriptive names.
- Prefer accessible role and label locators over brittle CSS or XPath selectors.
- Use Playwright's auto-waiting assertions; avoid fixed timeouts and sleeps.
- Keep each test independent and make setup/cleanup explicit.
- Generate unique data for records that may collide across workers or shards.
- Validate API response shapes at service boundaries.
- Keep secrets out of source control, logs, screenshots, and artifacts.
- Treat flaky retries as a signal to investigate, not as proof the issue is fixed.
- Keep page objects focused on interaction; keep scenario outcomes in tests.
- Run `npm run typecheck`, `npm run lint`, `npm run format:check`, and relevant tests before review.

## 22. FAQ

**Do I need a live application to run the included tests?**

No. The starter UI test uses a local page and the API test starts a local HTTP server. The
deployment availability test needs a real URL and is skipped unless explicitly enabled.

**How do I choose an environment?**

Set `TEST_ENV=qa` (or `dev`, `staging`, or `production`) and configure the matching environment
file or override its URLs through environment variables.

**How do I choose a browser?**

Set `BROWSER=chromium`, `BROWSER=firefox`, or `BROWSER=webkit`. CI runs all three in its matrix.

**How do I run only one test?**

Use `npx playwright test -g "part of the test name"` or tag a test and use `--grep`.

**Where are failures saved?**

Playwright output is under `test-results/`; screenshots and traces are retained on failure and
uploaded by CI.

**Does the user factory create a backend account?**

No. It generates and validates data only. Call an application-specific API service or add a
fixture if a test needs to create and remove backend records.

**Can I test production?**

Production runs are blocked by default. Avoid destructive production testing; only explicitly
opt in after reviewing the risk and test behavior.
