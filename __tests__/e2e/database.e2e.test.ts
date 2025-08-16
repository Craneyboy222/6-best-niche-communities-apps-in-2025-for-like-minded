import { test, expect } from '@playwright/test';

test('User can register, login, and interact with community', async ({ page }) => {
  await page.goto('http://localhost:3000');

  // Registration
  await page.click('text=Sign Up');
  await page.fill('input[name="username"]', 'e2euser');
  await page.fill('input[name="email"]', 'e2euser@example.com');
  await page.fill('input[name="password"]', 'password123');
  await page.click('text=Register');

  // Login
  await page.click('text=Login');
  await page.fill('input[name="email"]', 'e2euser@example.com');
  await page.fill('input[name="password"]', 'password123');
  await page.click('text=Login');

  // Create Community
  await page.click('text=Create Community');
  await page.fill('input[name="name"]', 'PlaywrightCommunity');
  await page.fill('textarea[name="description"]', 'A community created during e2e test');
  await page.click('text=Create');

  // Verify Community Creation
  await page.click('text=PlaywrightCommunity');
  const title = await page.textContent('h1');
  expect(title).toBe('PlaywrightCommunity');
});