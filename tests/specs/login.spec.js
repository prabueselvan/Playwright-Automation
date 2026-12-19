import {test, expect} from '../fixtures/test';

test.describe('Login Page', () => {
    test.beforeEach(async ({ loginPage }) => {
        await loginPage.open();
    });

    test('should not login with invalid credentials', async ({ loginPage }) => {
        await loginPage.login('invalid_user', 'invalid_password');
        await expect(loginPage.page.locator('[data-test="error"]')).toBeVisible();
    });

    test('should login with valid credentials', async ({ loginPage, inventoryPage }) => {
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(loginPage.page).toHaveURL('https://www.saucedemo.com/inventory.html');
        await inventoryPage.validateLogin();
        await inventoryPage.validate_filter_dropdown();
    });
});
