import { test, expect } from '@playwright/test';

test('profile page loads', async ({ page }) => {
    await page.goto('http://localhost:3000/profile');

    await page.waitForLoadState('domcontentloaded');

    await expect(page.locator('body')).toBeVisible();
});