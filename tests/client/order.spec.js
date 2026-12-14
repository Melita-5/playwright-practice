//@ts-check
import { test, expect } from '@playwright/test';
import { CLIENT_URLS, USER, COUNT_PRODUCTS, CART_STEPS, ORDER } from '../data/client-data';
import { LoginPage } from '../page-object/client/LoginPage';
import { DashboardPage } from '../page-object/client/DashboardPage';
import { ClientCartPage } from '../page-object/client/ClientCartPage';
import { CheckoutPage } from '../page-object/client/CheckOutPage';
import { ThankYouPage } from '../page-object/client/ThankYouPage';
import { OrderDetailsPage } from '../page-object/client/OrderDetailsPage';
import { OrderPage } from '../page-object/client/OrdersPage';

// Task 18c: client - order

test.beforeEach(async ({ page }) => {
    // login remote
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    // open the login page
    await loginPage.goto();
    // check: you are on the login page (URL)
    await expect(page).toHaveURL(loginPage.url);
    // login with USER email and password
    await loginPage.login(USER.email, USER.password);
    // check: the URL is the dashboard
    await expect(page).toHaveURL(dashboardPage.url);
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
    await expect(page).toHaveURL(clientCartPage.url);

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
    const orderPage = new OrderPage(page);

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
    await expect(page).toHaveURL(clientCartPage.url);

    // check: that the product is visible on the cart page
    await expect(clientCartPage.getProduct(productName)).toBeVisible();

    // check: the number of products on the page
    await expect(clientCartPage.visibleProducts).toHaveCount(cartCount);
    console.log(`Number of Cart products is: ${cartCount}`);

    // click on the Checkout button
    await clientCartPage.clickCheckout();

    // check: the URL is the checkout
    await expect(page).toHaveURL(orderPage.url);

    // check: your email is shown on the page
    await expect(checkoutPage.email).toHaveText(USER.email);

    // select the country
    await checkoutPage.selectCountry(shortN, countryName);

    // place the order
    await checkoutPage.placeOrder();
});



// 18c-3
test('after the order the thank-you page shows the order number', async ({ page }) => {

    // create the page objects: DashboardPage, ClientCartPage, CheckoutPage
    const dashboardPage = new DashboardPage(page);
    const clientCartPage = new ClientCartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const orderPage = new OrderPage(page);
    // create the page object: new ThankYouPage(page)
    const thankYouPage = new ThankYouPage(page);

    const productName = CART_STEPS[0].name;
    const cartCount = CART_STEPS[0].cartCount;
    const countryText = ORDER.countryText;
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
    await expect(page).toHaveURL(clientCartPage.url);

    // check: that the product is visible on the cart page
    await expect(clientCartPage.getProduct(productName)).toBeVisible();

    // check: the number of products on the page
    await expect(clientCartPage.visibleProducts).toHaveCount(cartCount);
    console.log(`Number of Cart products is: ${cartCount}`);

    // click on the Checkout button
    await clientCartPage.clickCheckout();

    // check: the URL is the checkout
    await expect(page).toHaveURL(orderPage.url);

    // check: your email is shown on the page
    await expect(checkoutPage.email).toHaveText(USER.email);

    // select the country
    await checkoutPage.selectCountry(countryText, countryName);

    // place the order
    await checkoutPage.placeOrder();

    // check: the URL is the thank-you page
    await expect(page).toHaveURL(thankYouPage.url);

    // check: message success
    await expect(thankYouPage.messageSuccess).toBeVisible();

    // check: the thank-you heading is visible
    await expect(thankYouPage.thankyou).toBeVisible();

    // read the order number (getOrderId)
    const orderId = await thankYouPage.getOrderId();

    // check: the order number is not empty
    await expect(thankYouPage.orderId).toBeVisible();

    // check: the order number is not empty
    expect(orderId).not.toBe('');
    expect(orderId.length).toBe(24);
    console.log(orderId.length);

    // console.log the order number
    console.log(`Order Id is: ${orderId}`);
});


// 18c - 4
test('the placed order is found in the orders list', async ({ page }) => {
    // create the page objects: DashboardPage, ClientCartPage, CheckoutPage
    const dashboardPage = new DashboardPage(page);
    const clientCartPage = new ClientCartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const thankYouPage = new ThankYouPage(page);

    // create the page object: Order and OrdrDetails(page)
    const ordersPage = new OrderPage(page);
    const orderDetailsPage = new OrderDetailsPage(page);

    const productName = CART_STEPS[0].name;
    const cartCount = CART_STEPS[0].cartCount;
    const countryText = ORDER.countryText;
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
    await expect(page).toHaveURL(clientCartPage.url);

    // check: that the product is visible on the cart page
    await expect(clientCartPage.getProduct(productName)).toBeVisible();

    // check: the number of products on the page
    await expect(clientCartPage.visibleProducts).toHaveCount(cartCount);
    console.log(`Number of Cart products is: ${cartCount}`);

    // click on the Checkout button
    await clientCartPage.clickCheckout();

    // check: the URL is the checkout
    await expect(page).toHaveURL(ordersPage.url);

    // check: your email is shown on the page
    await expect(checkoutPage.email).toHaveText(USER.email);

    // select the country
    await checkoutPage.selectCountry(countryText, countryName);

    // place the order
    await checkoutPage.placeOrder();

    // check: the URL is the thank-you page
    await expect(page).toHaveURL(thankYouPage.url);

    // check: message success
    await expect(thankYouPage.messageSuccess).toBeVisible();

    // check: the thank-you heading is visible
    await expect(thankYouPage.thankyou).toBeVisible();

    // read the order number (getOrderId)
    const orderId = await thankYouPage.getOrderId();

    // check: the order number is not empty
    await expect(thankYouPage.orderId).toBeVisible();

    // check: the order number is not empty
    expect(orderId).not.toBe('');
    expect(orderId.length).toBe(24);
    console.log(orderId.length);

    // console.log the order number
    console.log(`Order Id is: ${orderId}`);

    // go to the orders page
    await thankYouPage.goToOrders();

    // check: the URL is the orders page 
    await expect(page).toHaveURL(ordersPage.urlMyOrders);

    // check: the row with orderId is visible
    await expect(ordersPage.getRow(orderId)).toBeVisible();

    // click View in that row
    await ordersPage.viewOrder(orderId);

    // check: the URL is the order details page
    await expect(page).toHaveURL(orderDetailsPage.url);

    // check: the order details show the same orderId
    await expect(orderDetailsPage.orderIdText).toHaveText(orderId);
});



