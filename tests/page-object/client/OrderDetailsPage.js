//@ts-check
import { CLIENT_URLS } from '../../data/client-data';

export class OrderDetailsPage {
    /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        this.page = page;
        this.url = CLIENT_URLS.orderDetails;
        this.orderIdText = page.locator('.col-text');
    }
}