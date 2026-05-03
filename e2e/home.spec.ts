import { expect, test } from '@playwright/test';

test('shows the home page heading on first load', async ({ page }) => {
  await page.addInitScript(() => localStorage.clear());
  await page.goto('/');

  await expect(page.locator('h4')).toBeVisible();
});
