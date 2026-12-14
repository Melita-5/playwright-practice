//@ts-check
import { CLIENT_URLS } from '../../data/client-data';

export class OrdersPage {

    /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        this.page = page;
        this.url = CLIENT_URLS.order;
        this.urlMyOrders = CLIENT_URLS.myOrders;
        this.row = page.locator('tbody').locator('tr');
    }

    /** @param {string} orderId */
    getRow(orderId) {
        return this.row.filter({ hasText: orderId });
    }

    /** @param {string} orderId */
    async viewOrder(orderId) {
        await this.getRow(orderId).locator('button').filter({ hasText: 'View' }).click()
    }

}