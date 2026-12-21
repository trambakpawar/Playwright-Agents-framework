# Getting started

1. Install Node.js 22.18+ and npm.
2. Run `npm ci`.
3. Copy `.env.example` to `.env` and set `BASE_URL` and `API_BASE_URL` to a non-production test
   environment.
4. Install the selected browser with `npx playwright install chromium`.
5. Run `npm test`.

Select `TEST_ENV=qa` or another environment name to load its defaults from
`config/environments/<name>.env`. Values already in the process environment or `.env` override
those defaults. Zod rejects invalid URLs, browser names, worker counts, and log levels early.

Use `npm run typecheck`, `npm run lint`, and `npm run format:check` before opening a pull request.
Use `npm run allure:generate` after a test run to create the Allure report.
