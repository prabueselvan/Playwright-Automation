// spec: specs/SHOP-101-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/test';

test.describe('Sort dropdown', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('1.1 Sort dropdown is visible on the Products page (AC1)', async ({ page, inventoryPage }) => {
    // 1. Log in as described in the starting state
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await inventoryPage.validateLogin();
    await expect(page.getByText('Products', { exact: true })).toBeVisible();

    // 2. Look at the header row of the Products page
    await expect(inventoryPage.sortDropdown).toBeVisible();
    await expect(inventoryPage.sortDropdown).toBeEnabled();
    await expect(inventoryPage.sortDropdown).toHaveAccessibleName('Sort products');
  });
});
