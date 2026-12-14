//@ts-check
import { CLIENT_URLS } from '../../data/client-data';
export class ThankYouPage {
    /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        this.page = page;
        this.url = CLIENT_URLS.thanks;
        this.messageSuccess = page.getByLabel('Order Placed Successfully');
        this.thankyou = page.getByRole('heading', { name: 'Thankyou for the order.' });
        this.orderId = page.locator('tbody tr').locator('td label').filter({ hasText: '|' });
        this.orderPreview = page.getByRole('button', { name: 'ORDERS' });
    }

    // reads the order number from the page and returns it CLEAN (only the number)
    async getOrderId() {
        const textContent = await this.orderId.innerText();
        const orderId = textContent.replaceAll('|', '').trim();
        return orderId;
    }


    // click ORDERS in the header
    async goToOrders() {
        await this.orderPreview.click();
    }
}
