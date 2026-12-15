//@ts-check
import { test as base, expect } from '@playwright/test';
import { POManager } from '../page-object/client/POManager';
import { USER, COUNT_PRODUCTS, CART_PRODUCTS, ORDER } from '../data/client-data';
import { CheckOutPage } from '../page-object/client/CheckOutPage';
import { OrderDetailsPage } from '../page-object/client/OrderDetailsPage';

/**
 * @typedef {Object} ClientFixtures
 * @property {POManager} poManager
 * @property {POManager} loggedIn
 * @property {import('../page-object/client/DashboardPage').DashboardPage} dashboard
 * @property {import('../page-object/client/ClientCartPage').ClientCartPage} cartWithProduct
 * @property {string} orderId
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

        // fixure 3: returns one object
        dashboard: async ({ loggedIn }, use) => {
            const dashboard = loggedIn.dashboardPage;
            await use(dashboard);
        },


        cartWithProduct: async ({ loggedIn }, use) => {
            const dashboard = loggedIn.dashboardPage;
            const clientCartPage = loggedIn.clientCartPage;

            const productName = CART_PRODUCTS[0].name;
            const cartCount = CART_PRODUCTS[0].cartCount;

            // add the first product from CART_PRODUCTS
            await dashboard.addToCart(productName);

            // check: the "added" message is visible
            await expect(dashboard.productAddedAlert).toBeVisible();

            // check: the number at Cart is 1
            await expect(dashboard.cartCount).toHaveText(String(cartCount));

            // go to the cart 
            await dashboard.goToCart();

            // check: the URL is the cart
            await expect(loggedIn.page).toHaveURL(clientCartPage.url);

            await use(clientCartPage);
        },


        orderId: async ({ loggedIn, cartWithProduct }, use) => {
            const clientCartPage = cartWithProduct;
            const checkOutPage = loggedIn.checkOutPage;
            const thankYouPage = loggedIn.thankYouPage;

            const countryText = ORDER.countryText;
            const countryName = ORDER.country;

            // click on the Checkout button
            await clientCartPage.clickCheckout();

            // check: the URL is the checkout
            await expect(loggedIn.page).toHaveURL(checkOutPage.url);

            // check: your email is shown on the page
            await expect(checkOutPage.email).toHaveText(USER.email);

            // select the country
            await loggedIn.checkOutPage.selectCountry(countryText, countryName);

            // place the order
            await loggedIn.checkOutPage.placeOrder();

            // check: the URL is the thank-you page
            await expect(loggedIn.page).toHaveURL(thankYouPage.url);

            // read the order id
            const orderId = await thankYouPage.getOrderId();

            // check: the order id is not empty
            expect(orderId).not.toBe('');

            await use(orderId);
        },
    })
);

export { expect };

