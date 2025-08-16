import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('User can register', async ({ page }) => {
    await page.goto('/register');
    await page.fill('#username', 'testuser');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'Test@1234');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('User can login', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', 'testuser@example.com');
    await page.fill('#password', 'Test@1234');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });
});