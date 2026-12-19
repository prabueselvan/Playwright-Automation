// spec: specs/SHOP-101-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/test';

test.describe('Product set is preserved', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('3.2 Rapid consecutive sorting does not corrupt the product list (AC7, edge case)', async ({ inventoryPage }) => {
    // 1. Log in as described in the starting state
    await expect(inventoryPage.productNames()).toHaveCount(6);

    // 2. Without pausing, select each of the four options in turn, repeat the cycle 3 times, and finish on "Price (low to high)"
    const options = ['Name (A to Z)', 'Name (Z to A)', 'Price (low to high)', 'Price (high to low)'];
    for (let cycle = 0; cycle < 3; cycle++) {
      for (const option of options) {
        await inventoryPage.sortBy(option);
      }
    }
    await inventoryPage.sortBy('Price (low to high)');
    await expect(inventoryPage.selectedSortOption()).toHaveText('Price (low to high)');
    await expect(inventoryPage.activeSortLabel()).toHaveText('Price (low to high)');

    // 3. Read the product list
    await expect(inventoryPage.productNames()).toHaveCount(6);
    await expect
      .poll(async () => (await inventoryPage.getProducts()).map((product) => product.price))
      .toEqual([7.99, 9.99, 15.99, 15.99, 29.99, 49.99]);
    const names = await inventoryPage.productNames().allTextContents();
    expect(new Set(names).size).toBe(6);
  });
});
