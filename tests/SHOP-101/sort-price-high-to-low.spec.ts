// spec: specs/SHOP-101-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/test';

test.describe('Sort order', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('2.3 Price (high to low) shows the most expensive product first (AC6)', async ({ page, inventoryPage }) => {
    // 1. Log in as described in the starting state
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await inventoryPage.validateLogin();

    // 2. Select "Price (high to low)" in the sort dropdown
    await inventoryPage.sortBy('Price (high to low)');
    await expect(inventoryPage.selectedSortOption()).toHaveText('Price (high to low)');
    await expect(inventoryPage.activeSortLabel()).toHaveText('Price (high to low)');

    // 3. Read the name and price of every product from top to bottom
    await expect
      .poll(async () => (await inventoryPage.getProducts()).map((product) => product.price))
      .toEqual([49.99, 29.99, 15.99, 15.99, 9.99, 7.99]);

    const products = await inventoryPage.getProducts();
    expect(products[0]).toEqual({ name: 'Sauce Labs Fleece Jacket', price: 49.99 });
    expect(products[products.length - 1]).toEqual({ name: 'Sauce Labs Onesie', price: 7.99 });
    // The two 15.99 products may appear in either order
    expect(products).toHaveLength(6);
    expect(products).toEqual(expect.arrayContaining([
      { name: 'Sauce Labs Backpack', price: 29.99 },
      { name: 'Sauce Labs Bike Light', price: 9.99 },
      { name: 'Sauce Labs Bolt T-Shirt', price: 15.99 },
      { name: 'Sauce Labs Fleece Jacket', price: 49.99 },
      { name: 'Sauce Labs Onesie', price: 7.99 },
      { name: 'Test.allTheThings() T-Shirt (Red)', price: 15.99 },
    ]));
  });
});
