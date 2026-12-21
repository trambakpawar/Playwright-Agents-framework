# Getting started

The root [README](../README.md) is the complete learning and operating manual. This page
provides a short setup checklist.

## Requirements

- Node.js 22.18 or newer and npm.
- Git.
- VS Code is recommended for the configured MCP servers.
- A non-production application/API URL for application-specific tests.

## Install

```bash
git clone https://github.com/trambak1912/AIPlaywright.git
cd AIPlaywright
npm ci
cp .env.example .env
npx playwright install chromium
```

Edit `.env` to set real, non-production `BASE_URL` and `API_BASE_URL` values before testing an
application. The checked-in `config/environments/*.env` URLs use the reserved `.invalid`
domain; they are examples, not live systems. Keep credentials in an ignored `.env` or CI secret
store.

Install Firefox and WebKit binaries if you plan to use them locally:

```bash
npx playwright install firefox webkit
```

## Run a first test

```bash
npm run test:smoke
```

Run the complete local suite with `npm test`. The starter UI and API tests use local fixtures,
so they do not depend on a live application. The deployment check is skipped unless explicitly
enabled:

```bash
RUN_DEPLOYMENT_SMOKE=true \
BASE_URL=https://your-test-app.example \
API_BASE_URL=https://your-test-api.example \
npm run test:deployment
```

Run quality checks before a pull request:

```bash
npm run typecheck
npm run lint
npm run format:check
```

## Choose an environment

Set `TEST_ENV=dev`, `qa`, `staging`, or `production` to load
`config/environments/<name>.env`. Process environment variables and values loaded from `.env`
override environment-file defaults. Zod validates the final configuration at startup.

Production tests are blocked unless `ALLOW_PRODUCTION_TESTS=true` is explicitly set. Prefer
using a non-production environment, and do not run destructive tests against production.

For test-writing examples, POM, reports, and CI/CD, continue with the root README.
