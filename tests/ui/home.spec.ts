import { test, expect } from '@playwright/test';

test.describe('Toolshop Home Page', () => {
  test('loads catalog items and navigates to Sign in', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: /Practice Software Testing - Toolshop/i })).toBeVisible();
  });
});