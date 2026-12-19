// spec: specs/SHOP-101-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/test';

test.describe('Sort dropdown', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('1.2 Dropdown lists exactly four options in the required order (AC2)', async ({ page, inventoryPage }) => {
    // 1. Log in as described in the starting state
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await inventoryPage.validateLogin();

    // 2. Read all options of the sort dropdown
    await expect(inventoryPage.sortOptions()).toHaveText([
      'Name (A to Z)',
      'Name (Z to A)',
      'Price (low to high)',
      'Price (high to low)',
    ]);
  });
});
