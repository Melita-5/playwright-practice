//@ts-check
import { test, expect } from '@playwright/test';
import { CLIENT_URLS, USER, COUNT_PRODUCTS, CART_PRODUCTS } from '../data/client-data';
import { LoginPage } from '../page-object/client/LoginPage';
import { DashboardPage } from '../page-object/client/DashboardPage';


// Task 18b: client - dashboard

test.beforeEach(async ({ page }) => {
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
});


// 18b
for (const product of CART_PRODUCTS) {
    test(`Product ${product.name} is added to the cart`, async ({ page }) => {
        // create the page object: new DashboardPage(page)
        const dashboardPage = new DashboardPage(page);
        const productName = product.name;
        const cartCount = product.cartCount;

        // add the product from CART_PRODUCTS
        await dashboardPage.addToCart(productName);

        // check: the "added" message is visible
        await expect(dashboardPage.productAddedAlert).toBeVisible();

        // check: the number at Cart is 1
        await expect(dashboardPage.cartCount).toHaveText(String(cartCount));
        console.log(`Added '${productName}' -> number at Cart: ${cartCount}`);
    });
}