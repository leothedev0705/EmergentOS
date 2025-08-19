import { test, expect } from '@playwright/test';

test('home renders h1', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
});

test('pricing route exists', async ({ page }) => {
  await page.goto('/pricing');
  await expect(page.locator('body')).toBeVisible();
});

test('compliance renders h1', async ({ page }) => {
  await page.goto('/compliance');
  await expect(page.locator('h1')).toBeVisible();
});



