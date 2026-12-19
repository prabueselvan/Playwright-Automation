// spec: specs/SHOP-101-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/test';

test.describe('Sort dropdown', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('1.3 Name (A to Z) is selected and applied by default (AC3)', async ({ inventoryPage }) => {
    // 1. Log in as described in the starting state, without touching the dropdown
    await expect(inventoryPage.selectedSortOption()).toHaveText('Name (A to Z)');
    await expect(inventoryPage.activeSortLabel()).toHaveText('Name (A to Z)');

    // 2. Read the product names from top to bottom
    await expect(inventoryPage.productNames()).toHaveText([
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Onesie',
      'Test.allTheThings() T-Shirt (Red)',
    ]);
  });
});
