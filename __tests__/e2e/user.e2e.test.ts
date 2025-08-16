import { test, expect } from '@playwright/test';

const testUser = { username: 'testuser', password: 'Test@1234', email: 'testuser@example.com' };

test.describe('User Profile', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', testUser.email);
    await page.fill('#password', testUser.password);
    await page.click('button[type="submit"]');
  });

  test('User can view profile', async ({ page }) => {
    await page.goto('/profile');
    await expect(page.locator('.profile-username')).toHaveText(testUser.username);
  });

  test('User can update profile', async ({ page }) => {
    await page.goto('/profile/edit');
    await page.fill('#bio', 'This is a test bio');
    await page.click('button[type="submit"]');
    await expect(page.locator('.profile-bio')).toHaveText('This is a test bio');
  });
});