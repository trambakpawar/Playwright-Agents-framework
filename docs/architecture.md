# Architecture

The framework uses a modular, layered structure. Tests describe scenarios; fixtures inject
reusable dependencies; page objects and API services perform application interactions; schemas
validate configuration, data, and API responses.

```text
tests
  └── fixtures
       ├── PageFactory -> page objects -> reusable UI components -> Playwright Page
       └── API fixture -> ApiClient -> services -> Playwright APIRequestContext

core: BrowserFactory / BrowserManager, Winston logger, errors, utilities
data: Faker-backed builders, factories, Zod schemas
config: dotenv loading, environment selection, Zod validation
infrastructure: Playwright configuration, GitHub Actions, Jenkins, reports
AI: browser MCP, Playwright Test MCP, planner/generator/healer agents
```

## Layer responsibilities

- **Tests (`tests/`)** describe one user-visible or API behavior and assert outcomes.
- **Fixtures (`src/fixtures/`)** inject the page factory, logger, or API client and own
  per-test setup and cleanup.
- **Pages (`src/pages/`)** implement the Page Object Model. `BasePage` centralizes shared
  navigation; application pages and components encapsulate locators and actions.
- **Core (`src/core/`)** provides optional browser lifecycle utilities, logging, shared errors,
  configuration exports, and utilities. The Playwright Test runner owns browsers in normal
  test suites; do not launch a second browser inside a test.
- **Data (`src/data/`, `src/builders/`, `src/factories/`)** generates and validates data.
  Factories do not create or clean up records in a remote backend.
- **Services (`src/api/`)** perform API requests and validate response bodies at the boundary.
- **Configuration (`config/`)** loads environment defaults and validates settings with Zod.
- **Reporting and infrastructure** are configured through `playwright.config.ts`, GitHub
  workflows, and `Jenkinsfile`.
- **AI (`.vscode/mcp.json`, `.github/agents/`)** provides Playwright browser/test MCP servers
  and planner, generator, and healer agents.

## Directory map

```text
config/                  Environment schema and dev/QA/staging/production defaults
src/
  api/                   API clients and services
  builders/              Fluent test-data builders
  core/                  Browser, logger, configuration, errors, utilities
  data/                  Schemas and test-data location
  factories/             User, page, and browser factories
  fixtures/              Dependency injection and test lifecycle
  pages/                 Base page, application pages, components
  strategies/            Authentication, user-data, and retry strategies
tests/
  api/                   API tests
  deployment/            Explicitly enabled deployment availability test
  integration/           Framework integration examples
  regression/            Regression examples
  smoke/                 Fast smoke examples
docs/                    Supporting topic guides; README is the full manual
scripts/                 Cleanup and report generation
```

## Data and control flow

```text
test -> fixture -> page object -> Playwright browser
test -> API fixture -> ApiClient/service -> Playwright API request
test -> UserFactory -> TestDataBuilder -> Faker -> Zod schema
Playwright config -> config.ts -> dotenv environment values -> EnvironmentSchema
```

For a complete walkthrough and runnable commands, see the root [README](../README.md).
