# Playwright API Automation Framework

A TypeScript automation starter using Playwright Test, layered modules, schema-validated
configuration and test data, Allure/HTML reporting, and Playwright's MCP and test agents.

## Requirements

- Node.js 22.18 or newer
- npm
- Playwright Chromium (`npx playwright install chromium`)

## Getting started

```bash
npm ci
cp .env.example .env
npx playwright install chromium
npm test
```

The checked-in environment files use reserved `.invalid` example hosts. Replace the relevant
`BASE_URL` and `API_BASE_URL` with your test environment's addresses before running against an
application. Keep credentials in an untracked `.env` or CI secret store; never commit them.

## Commands

| Command                                | Purpose                                                |
| -------------------------------------- | ------------------------------------------------------ |
| `npm test`                             | Run the full suite with Playwright workers             |
| `npm run test:smoke`                   | Run smoke tests                                        |
| `npm run test:regression`              | Run regression tests                                   |
| `npm run test:integration`             | Run integration tests                                  |
| `npm run test:api`                     | Run API tests                                          |
| `npm run test:shard:1` (or `:2`, `:3`) | Run one of three shards                                |
| `npm run typecheck`                    | Type-check source, tests, and configuration            |
| `npm run lint`                         | Run ESLint                                             |
| `npm run format:check`                 | Check Prettier formatting                              |
| `npm run allure:generate`              | Build the Allure report from `allure-results`          |
| `npm run allure:open`                  | Open the generated Allure report                       |
| `npm run clean`                        | Remove generated reports, test output, and build files |

Set `TEST_ENV` to `dev`, `qa`, `staging`, or `production` to select an environment file in
`config/environments/`. Process environment variables and `.env` values take precedence over
that file. `BROWSER` selects `chromium`, `firefox`, or `webkit`. `PLAYWRIGHT_WORKERS` controls
local parallel workers; CI uses two workers per shard.

Production runs are disabled unless `ALLOW_PRODUCTION_TESTS=true` is explicitly set.

## Architecture

- `config/`: dotenv loading and Zod validation for runtime settings.
- `src/core/`: browser lifecycle, logging, shared configuration, errors, and utilities.
- `src/fixtures/`: Playwright fixtures for page objects and API clients.
- `src/pages/`: page objects and reusable UI components.
- `src/api/`: schema-validated API clients and services.
- `src/factories/`, `src/builders/`, `src/strategies/`: user/browser/page factories, test-data
  builder, authentication strategy, and retry strategy.
- `src/data/`, `src/types/`: test data schemas and shared types.
- `tests/`: smoke, regression, integration, and API suites.

See `docs/` for the layer boundaries, examples, reports, CI, and agent workflow.

## Reports and CI

Playwright writes HTML, JUnit, and Allure results for each run. In CI, shard jobs also produce
Playwright blob reports which the regression workflow merges into one HTML report. Reports and
test artifacts are uploaded even when a test job fails.

Jenkins uses parallel Playwright shards and archives test artifacts. Configure the Jenkins
NodeJS tool named `Node 22`, and install the Allure Jenkins plugin plus its command-line tool.
The GitHub workflows need no repository secrets until real environment endpoints or credentials
are introduced.

## AI tools

`.vscode/mcp.json` configures the Playwright browser MCP server and Playwright Test MCP server.
The planner, generator, and healer agents live in `.github/agents/`; regenerate them after
Playwright upgrades with `npx playwright init-agents --loop=vscode`.
