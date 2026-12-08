//@ts-check
import { CLIENT_URLS, LOGIN_ERRORS } from '../../data/client-data';

export class LoginPage {

    /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        this.page = page;
        this.emailField = page.getByRole('textbox', { name: 'email@example.com' });
        this.passwordField = page.getByPlaceholder('enter your passsword');
        this.loginBtn = page.getByRole('button', { name: 'Login' });
        this.product = page.locator('div.card');
    }

    // open the login page (baseURL + /client)
    async goto() {
        await this.page.goto(CLIENT_URLS.start);
    }

    /**
     * @param {string} email
     * @param {string} password
     */
    async login(email, password) {
        await this.emailField.fill(email);
        await this.passwordField.fill(password);
        await this.loginBtn.click();
    }


    // returns the error message with this text (a locator - nothing is clicked)
    /** @param {string} text */
    getErrorMessage(text) {
        return this.page.getByText(text, { exact: true });
    }

}