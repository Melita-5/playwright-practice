// @ts-check
import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-object/client/LoginPage';
import { USER, CLIENT_URLS, LOGIN_ERRORS, COUNT_PRODUCTS, FIRST_PRODUCT } from '../data/client-data';
import { DashboardPage } from '../page-object/client/DashboardPage';

// Task 18: client - login

// 18a-1
test('login with valid user opens the products page', async ({ page }) => {
    // login remote
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    // open the login page
    await loginPage.goto();

    // check: you are on the login page (URL)
    await expect(page).toHaveURL(CLIENT_URLS.login);

    // login with USER email and password
    await loginPage.login(USER.email, USER.password);

    // check: the URL is the dashboard
    await expect(page).toHaveURL(CLIENT_URLS.dashboard);

    // check: products are visible
    await expect(dashboardPage.productList).toHaveCount(COUNT_PRODUCTS.count);

    // check: first product
    await expect(dashboardPage.productList.first()).toContainText(FIRST_PRODUCT.name);
});

// 18a-2
for (const item of LOGIN_ERRORS) {
    test(`login with ${item.case} shows an error`, async ({ page }) => {
        // create the page object: new LoginPage(page)
        const loginPage = new LoginPage(page);

        // open the login page
        await loginPage.goto();

        // check: you are on the login page (URL)
        await expect(page).toHaveURL(CLIENT_URLS.login);


        // login with email and password
        await loginPage.login(item.email, item.password);

        // check: ALL messages from item.messages are shown
        for (const message of item.messages) {
            // check: this message is visible
            await expect(loginPage.getErrorMessage(message)).toBeVisible();
        }
        console.log(`Case '${item.case}' shows: ${item.messages}`);

        // check: you are still on the login page
        await expect(page).toHaveURL(CLIENT_URLS.login);
    });
}