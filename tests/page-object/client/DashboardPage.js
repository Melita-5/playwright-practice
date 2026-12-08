export class DashboardPage {

    /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        this.page = page;
        this.product = page.locator('div.card');
    }
}