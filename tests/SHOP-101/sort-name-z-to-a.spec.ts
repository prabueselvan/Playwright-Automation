// spec: specs/SHOP-101-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/test';

test.describe('Sort order', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('2.1 Name (Z to A) shows products in reverse alphabetical order (AC4)', async ({ page, inventoryPage }) => {
    // 1. Log in as described in the starting state
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await inventoryPage.validateLogin();

    // 2. Select "Name (Z to A)" in the sort dropdown
    await inventoryPage.sortBy('Name (Z to A)');
    await expect(inventoryPage.selectedSortOption()).toHaveText('Name (Z to A)');
    await expect(inventoryPage.activeSortLabel()).toHaveText('Name (Z to A)');

    // 3. Read the product names from top to bottom
    await expect(inventoryPage.productNames()).toHaveText([
      'Test.allTheThings() T-Shirt (Red)',
      'Sauce Labs Onesie',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Bike Light',
      'Sauce Labs Backpack',
    ]);
  });
});
