// spec: specs/SHOP-101-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/test';

test.describe('Sort order', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('2.4 Switching back and repeating a sort gives the same result (edge case)', async ({ inventoryPage }) => {
    const namesAToZ = [
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Onesie',
      'Test.allTheThings() T-Shirt (Red)',
    ];
    const namesZToA = [...namesAToZ].reverse();

    // 1. Log in and record the product names in order
    await expect(inventoryPage.productNames()).toHaveText(namesAToZ);
    const recordedNames = await inventoryPage.productNames().allTextContents();

    // 2. Select "Price (high to low)", then "Name (Z to A)"
    await inventoryPage.sortBy('Price (high to low)');
    await expect(inventoryPage.activeSortLabel()).toHaveText('Price (high to low)');
    await inventoryPage.sortBy('Name (Z to A)');
    await expect(inventoryPage.productNames()).toHaveText(namesZToA);

    // 3. Select "Name (Z to A)" again
    await inventoryPage.sortBy('Name (Z to A)');
    await expect(inventoryPage.productNames()).toHaveText(namesZToA);

    // 4. Select "Name (A to Z)"
    await inventoryPage.sortBy('Name (A to Z)');
    await expect(inventoryPage.selectedSortOption()).toHaveText('Name (A to Z)');
    await expect(inventoryPage.activeSortLabel()).toHaveText('Name (A to Z)');
    await expect(inventoryPage.productNames()).toHaveText(recordedNames);
  });
});
