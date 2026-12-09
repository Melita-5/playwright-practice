//@ts-check
import { test, expect } from '@playwright/test';
import { CLIENT_URLS, USER, COUNT_PRODUCTS, CART_PRODUCTS, CART_STEPS, CART_ONE_PRODUCT } from '../data/client-data';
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

// 18b-1
test('One product can be added to the cart', async ({ page }) => {
    // create the page object: new DashboardPage(page)
    const dashboardPage = new DashboardPage(page);
    const productName = CART_PRODUCTS[0].name;
    const cartCount = CART_PRODUCTS[0].cartCount;

    // add the first product from CART_PRODUCTS
    await dashboardPage.addToCart(productName);

    // check: the "added" message is visible
    await expect(dashboardPage.productAddedAlert).toBeVisible();

    // check: the number at Cart is 1
    await expect(dashboardPage.cartCount).toHaveText(String(cartCount));
    console.log(`Added '${productName}' -> number at Cart: ${cartCount}`);
});


// 18b-2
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


// 18b-3
test('Several products are added one by one and the number at Cart grows', async ({ page }) => {
    // create the page object: new DashboardPage(page)
    const dashboardPage = new DashboardPage(page);

    for (const product of CART_STEPS) {
        const productName = product.name;
        const cartCount = product.cartCount;

        // add the product
        await dashboardPage.addToCart(productName);

        // check: the "added" message is visible
        await expect(dashboardPage.productAddedAlert).toBeVisible();

        // check: the number at Cart is 1
        await expect(dashboardPage.cartCount).toHaveText(String(cartCount));
        console.log(`Added '${productName}' -> number at Cart: ${cartCount}`);
    }
});


// 18b-4
test('The same product added twice is counted only once', async ({ page }) => {
    // create the page object: new DashboardPage(page)
    const dashboardPage = new DashboardPage(page);

    const productName = CART_ONE_PRODUCT.name;
    const cartCount = CART_ONE_PRODUCT.cartCount;

    for (let i = 0; i < 2; i++) {
        // add the product
        await dashboardPage.addToCart(productName);

        // check: the "added" message is visible
        await expect(dashboardPage.productAddedAlert).toBeVisible();

        // check: the number at Cart = cartCount
        await expect(dashboardPage.cartCount).toHaveText(String(cartCount));
        console.log(`Added '${productName}' -> number at Cart: ${cartCount}`);

        // wait until the previous message is gone
        await expect(dashboardPage.productAddedAlert).toBeHidden();
    }
});