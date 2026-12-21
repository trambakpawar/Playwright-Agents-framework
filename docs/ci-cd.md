# CI/CD

GitHub Actions runs smoke tests on pull requests, sharded regression tests on pushes, and
scheduled API/regression tests. Regression shards upload Playwright blob and Allure results; a
merge job produces consolidated HTML and Allure reports.

Jenkins runs the same three Playwright shards in parallel. Configure a NodeJS installation
named `Node 22` and the Allure Jenkins plugin/command-line tool. Both pipelines install the
Chromium browser and preserve reports and test results as build artifacts.

To run shards manually:

```bash
npm run test:shard:1
npm run test:shard:2
npm run test:shard:3
```

For CI, prefer Playwright's `--shard=<index>/<total>` option with the same test selection and
configuration across all shard jobs.
