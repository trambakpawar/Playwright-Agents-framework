import { expect, test } from '@playwright/test';
test('deployed application responds successfully at its base URL', async ({ page }) => {
  test.skip(
    process.env.RUN_DEPLOYMENT_SMOKE !== 'true',
    'Set RUN_DEPLOYMENT_SMOKE=true and BASE_URL to run the deployment smoke check.',
  );

  const response = await page.goto('/');
  if (!response) {
    throw new Error('The deployment did not return an HTTP response');
  }

  expect(response.ok(), `Deployment returned HTTP ${response.status()}`).toBe(true);
});
