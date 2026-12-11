//@ts-check
import { test, expect } from '@playwright/test';
import { CLIENT_URLS, USER, COUNT_PRODUCTS, CART_STEPS, ORDER } from '../data/client-data';
import { LoginPage } from '../page-object/client/LoginPage';
import { DashboardPage } from '../page-object/client/DashboardPage';
import { ClientCartPage } from '../page-object/client/ClientCartPage';
import { CheckoutPage } from '../page-object/client/CheckOutPage';

// Task 18c: client - order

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

// 18c-1
test('Added products are shown in the cart', async ({ page }) => {
    // create the page object: new DashboardPage(page)
    const dashboardPage = new DashboardPage(page);
    const clientCartPage = new ClientCartPage(page);

    for (const product of CART_STEPS) {
        const productName = product.name;
        const cartCount = product.cartCount;

        // add the product
        await dashboardPage.addToCart(productName);

        // check: the "added" message is visible
        await expect(dashboardPage.productAddedAlert).toBeVisible();

        // check: the number of products in the cart = number of added products
        await expect(dashboardPage.cartCount).toHaveText(String(cartCount));
        console.log(`Added '${productName}' -> number at Cart: ${cartCount}`);
    }
    // go to the cart 
    await dashboardPage.goToCart();

    // check: the URL is the cart
    await expect(page).toHaveURL(CLIENT_URLS.cart);

    // check: every product name is in the cart (loop)
    for (const product of CART_STEPS) {
        const productName = product.name;

        await expect(clientCartPage.getProduct(productName)).toBeVisible();
    }
    // check: the number of products on the page
    await expect(clientCartPage.visibleProducts).toHaveCount(CART_STEPS.length);
    console.log(`Number of Cart products is: ${CART_STEPS.length}`);

    // click on the Checkout button
    await clientCartPage.clickCheckout();
});



// 18c-2
test('order can be placed from the cart', async ({ page }) => {
    // create the page objects: DashboardPage, ClientCartPage, CheckoutPage
    const dashboardPage = new DashboardPage(page);
    const clientCartPage = new ClientCartPage(page);
    const checkoutPage = new CheckoutPage(page);

    const productName = CART_STEPS[0].name;
    const cartCount = CART_STEPS[0].cartCount;
    const shortN = ORDER.countryText;
    const countryName = ORDER.country;

    // add one product, go to the cart, click Checkout
    await dashboardPage.addToCart(productName);

    // check: the "added" message is visible
    await expect(dashboardPage.productAddedAlert).toBeVisible();

    // check: the number of products in the cart = number of added products
    await expect(dashboardPage.cartCount).toHaveText(String(cartCount));
    console.log(`Added '${productName}' -> number at Cart: ${cartCount}`);

    // go to the cart 
    await dashboardPage.goToCart();

    // check: the URL is the cart
    await expect(page).toHaveURL(CLIENT_URLS.cart);

    // check: that the product is visible on the cart page
    await expect(clientCartPage.getProduct(productName)).toBeVisible();

    // check: the number of products on the page
    await expect(clientCartPage.visibleProducts).toHaveCount(cartCount);
    console.log(`Number of Cart products is: ${cartCount}`);

    // click on the Checkout button
    await clientCartPage.clickCheckout();

    // check: the URL is the checkout
    await expect(page).toHaveURL(CLIENT_URLS.order);

    // check: your email is shown on the page
    await expect(checkoutPage.email).toHaveText(USER.email);

    // select the country
    await checkoutPage.selectCountry(shortN, countryName);

    // place the order
    await checkoutPage.placeOrder();
});





