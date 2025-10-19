import { test, expect } from '@playwright/test';
// Browser to context to page model 
// test.describe, test.beforeEach, test.afterEach
// test.skip, test.only, test.describe.skip, test.describe.only 
// test.setTimeout, test.slow
// test.info(), test.fail(), test.fixme()
// test.extend
// Fixtures: page, context, browser, request, response, workerInfo, baseURL 

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
