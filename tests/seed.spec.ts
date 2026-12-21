import { expect, test } from '@playwright/test';

test('seed the browser with a minimal accessible page', async ({ page }) => {
  await page.setContent('<main><h1>Test application seed</h1></main>');
  await expect(page.getByRole('heading', { name: 'Test application seed' })).toBeVisible();
});
