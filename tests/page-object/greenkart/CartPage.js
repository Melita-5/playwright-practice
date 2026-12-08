//@ts-check
import { URL_CART } from '../../data/greenkart-data';

export class CartPage {

    /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        this.page = page;
        this.url = URL_CART;

        this.promoCode = page.getByRole('textbox', { name: 'Enter promo code' });
        this.apply = page.getByRole('button', { name: 'Apply' });
        this.totalAmount = page.locator('.totAmt');

        this.promoMessage = page.locator('.promoInfo');
        this.discount = page.locator('.discountPerc');
        this.totalAfterDiscount = page.locator('.discountAmt');

    }

    /**
     * @param {string} code 
     */
    async applyPromo(code) {
        await this.promoCode.fill(code);
        await this.apply.click();
    }
}




