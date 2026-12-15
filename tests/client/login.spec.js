// @ts-check
import { test, expect } from '@playwright/test';
import { USER, LOGIN_ERRORS, COUNT_PRODUCTS, FIRST_PRODUCT } from '../data/client-data';
import { POManager } from '../page-object/client/POManager';

// Task 18: client - login

// 18a-1
test('login with valid user opens the products page', async ({ page }) => {
    // login remote
    const poManager = new POManager(page);

    // open the login page
    await poManager.loginPage.goto();

    // check: you are on the login page (URL)
    await expect(page).toHaveURL(poManager.loginPage.url);

    // login with USER email and password
    await poManager.loginPage.login(USER.email, USER.password);

    // check: the URL is the dashboard
    await expect(page).toHaveURL(poManager.dashboardPage.url);

    // check: products are visible
    await expect(poManager.dashboardPage.productList).toHaveCount(COUNT_PRODUCTS.count);

    // check: first product
    await expect(poManager.dashboardPage.productList.first()).toContainText(FIRST_PRODUCT.name);
});

// 18a-2
for (const item of LOGIN_ERRORS) {
    test(`login with ${item.case} shows an error`, async ({ page }) => {

        const poManager = new POManager(page);

        // open the login page
        await poManager.loginPage.goto();

        // check: you are on the login page (URL)
        await expect(page).toHaveURL(poManager.loginPage.url);

        // login with email and password
        await poManager.loginPage.login(item.email, item.password);

        // check: ALL messages from item.messages are shown
        for (const message of item.messages) {
            // check: this message is visible
            await expect(poManager.loginPage.getErrorMessage(message)).toBeVisible();
        }
        console.log(`Case '${item.case}' shows: ${item.messages}`);

        // check: you are still on the login page
        await expect(page).toHaveURL(poManager.loginPage.url);
    });
}