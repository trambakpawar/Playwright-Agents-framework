# CI/CD

The root [README](../README.md) is the complete manual. This page summarizes the current
pipelines and the settings needed to operate them.

## GitHub Actions

- [`smoke.yml`](../.github/workflows/smoke.yml) runs type-check, lint, formatting, and smoke
  tests on pull requests.
- [`deployment-smoke.yml`](../.github/workflows/deployment-smoke.yml) checks the application
  root after a successful deployment status. Manual dispatch accepts a deployment URL.
- [`regression.yml`](../.github/workflows/regression.yml) runs on pushes, manual dispatch, and
  reusable invocation. It runs a 3-shard by 3-browser matrix across Chromium, Firefox, and
  WebKit.
- [`scheduled-tests.yml`](../.github/workflows/scheduled-tests.yml) starts the regression
  workflow nightly.

The deployment smoke workflow sets `RUN_DEPLOYMENT_SMOKE=true` and takes its `BASE_URL` from
the deployment status URL or manual input. Define the `API_BASE_URL` repository variable if the
API endpoint differs from the app URL. Ensure the deployment URL is reachable from GitHub-hosted
runners.

Each regression job publishes Playwright blob, Allure, JUnit, and test-result artifacts even
when tests fail. Test-result artifacts contain failure screenshots and traces. The report job
merges available shard reports; artifacts are retained for 30 days.

## Jenkins

`Jenkinsfile` runs a nightly browser/shard matrix and archives reports and test results. Configure
a NodeJS tool named `Node 22` and the Allure Jenkins plugin/command-line setup. A multibranch
pipeline or equivalent job trigger is needed for Jenkins pull-request validation. Actual
distribution across machines depends on available Jenkins agents and executors.

## Run shards manually

```bash
npm test -- --shard=1/3
npm test -- --shard=2/3
npm test -- --shard=3/3
```

All shard jobs must use the same test selection and shard count. The local `BROWSER` variable
selects one browser; CI sets it through the browser matrix.
