import { expect } from '@playwright/test'
export class InventoryPage {

    constructor(page) {
        this.page = page;
        this.logintext = page.locator('.app_logo');
        this.inventoryItems = page.locator('.inventory_item');
        this.cartButton = page.locator('.shopping_cart_link');
        this.sortDropdown = page.getByTestId('product-sort-container');
        this.sortValues = page.locator('option')
    }

    async validateLogin() {
        await expect(this.logintext).toBeVisible();
    }

    async validate_filter_dropdown() {
        await expect(this.sortDropdown).toBeVisible();
        const values = await this.sortValues.evaluateAll(
        options => options.map(o => o.value));   
        expect(values).toEqual(['az', 'za', 'lohi', 'hilo']);    
    }

    async sortBy(label) {
        await this.sortDropdown.selectOption({ label });
    }

    sortOptions() {
        return this.sortDropdown.locator('option');
    }

    selectedSortOption() {
        return this.sortDropdown.locator('option:checked');
    }

    activeSortLabel() {
        return this.page.getByTestId('active-option');
    }

    productNames() {
        return this.page.getByTestId('inventory-item-name');
    }

    async getProducts() {
        const items = await this.page.getByTestId('inventory-item').all();
        return Promise.all(items.map(async (item) => ({
            name: await item.getByTestId('inventory-item-name').innerText(),
            price: Number((await item.getByTestId('inventory-item-price').innerText()).replace('$', '')),
        })));
    }
}
