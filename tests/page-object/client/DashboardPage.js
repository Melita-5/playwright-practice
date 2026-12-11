//@ts-check
import { CLIENT_URLS } from '../../data/client-data';

export class DashboardPage {

    /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        this.page = page;
        this.url = CLIENT_URLS.dashboard;
        this.productList = page.locator('div.card');
        this.visibleProducts = this.productList.filter({ visible: true });
        this.cartButton = page.locator("[routerlink*='cart']");
        this.cartCount = this.cartButton.locator('label');
        this.productAddedAlert = page.getByRole('alert', { name: 'Product Added To Cart' });
    }


    // returns THE card with this name
    /** @param {string} name */
    getProduct(name) {
        return this.visibleProducts.filter({ hasText: name });
    }

    // clicks "Add To Cart" in the card with this name
    /** @param {string} name */
    async addToCart(name) {
        await this.getProduct(name).getByRole('button', { name: 'Add To Cart' }).click();
    }

    async goToCart() {
        await this.cartButton.click();
    }

}
