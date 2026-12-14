//@ts-check
import { CLIENT_URLS } from "../../data/client-data";


export class CheckOutPage {

    /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        this.page = page;
        this.url = CLIENT_URLS.order;
        this.countryField = page.getByRole('textbox', { name: 'Select Country' });
        this.countryList = page.locator('section.ta-results').filter({ visible: true });
        this.email = page.locator('div.user__name label');
        this.placeOrderBtn = page.locator('a:has-text("PLACE ORDER")');
    }

    /**
         * @param {string} text
         * @param {string} country
         */
    async selectCountry(text, country) {
        // type the text slowly
        await this.countryField.pressSequentially(text, { delay: 100 });
        // click the suggestion with this country name
        await this.countryList.getByText(country, { exact: true }).click();
    }

    async placeOrder() {
        await this.placeOrderBtn.click();
    }
}

