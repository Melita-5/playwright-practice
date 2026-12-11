//@ts-check
import { CLIENT_URLS } from "../../data/client-data";

export class ClientCartPage {
    /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        this.page = page;
        this.url = CLIENT_URLS.cart;
        this.productName = page.locator('div.cart').locator('.items');
        this.visibleProducts = this.productName.filter({ visible: true });
        this.checkoutBtn = page.getByRole('button', { name: 'Checkout' });
    }
    // returns THE product in the cart with this name (a locator)
    /**@param {string} name */
    getProduct(name) {
        return this.visibleProducts.filter({ hasText: name });
    }

    async clickCheckout() {
        await this.checkoutBtn.click();
    }
}
