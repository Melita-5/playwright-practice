//@ts-check
import { test as base, expect } from '@playwright/test';
import { POManager } from '../page-object/client/POManager';
import { USER, COUNT_PRODUCTS } from '../data/client-data';

/**
 * @typedef {Object} ClientFixtures
 * @property {POManager} poManager
 * @property {POManager} loggedIn
 */

export const test = base.extend(
    /** @type {import('@playwright/test').Fixtures<ClientFixtures, {}, import('@playwright/test').PlaywrightTestArgs & import('@playwright/test').PlaywrightTestOptions, import('@playwright/test').PlaywrightWorkerArgs & import('@playwright/test').PlaywrightWorkerOptions>} */
    ({
        // fixture 1: gives the test a ready POManager
        poManager: async ({ page }, use) => {
            const poManager = new POManager(page);
            await use(poManager);
        },

        // fixture 2: gives the test a POManager that is ALREADY LOGGED IN
        loggedIn: async ({ poManager }, use) => {
            // open the login page
            await poManager.loginPage.goto();
            // check: you are on the login page (URL)
            await expect(poManager.page).toHaveURL(poManager.loginPage.url);
            // login with USER email and password
            await poManager.loginPage.login(USER.email, USER.password);
            // check: the URL is the dashboard
            await expect(poManager.page).toHaveURL(poManager.dashboardPage.url);
            // check: products are visible
            await expect(poManager.dashboardPage.productList).toHaveCount(COUNT_PRODUCTS.count);

            await use(poManager);
        },
    })
);

export { expect };