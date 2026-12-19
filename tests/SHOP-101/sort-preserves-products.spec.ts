// spec: specs/SHOP-101-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/test';

const byName = (products: { name: string; price: number }[]) =>
  [...products].sort((a, b) => a.name.localeCompare(b.name));

test.describe('Product set is preserved', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('3.1 No sort option adds, removes or duplicates products (AC7)', async ({ inventoryPage }) => {
    // 1. Log in and record the name and price of every product
    await expect(inventoryPage.productNames()).toHaveCount(6);
    const recorded = byName(await inventoryPage.getProducts());
    expect(new Set(recorded.map((product) => product.name)).size).toBe(6);

    // 2. Select "Name (Z to A)" and record all name and price pairs
    // 3. Repeat for "Price (low to high)"
    // 4. Repeat for "Price (high to low)"
    // 5. Repeat for "Name (A to Z)"
    for (const option of ['Name (Z to A)', 'Price (low to high)', 'Price (high to low)', 'Name (A to Z)']) {
      await inventoryPage.sortBy(option);
      await expect(inventoryPage.activeSortLabel()).toHaveText(option);
      await expect(inventoryPage.productNames()).toHaveCount(6);
      await expect.poll(async () => byName(await inventoryPage.getProducts()), { message: option }).toEqual(recorded);
    }
  });
});
