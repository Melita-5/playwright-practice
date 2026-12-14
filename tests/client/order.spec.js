//@ts-check
import { test, expect } from '@playwright/test';
import { CLIENT_URLS, USER, COUNT_PRODUCTS, CART_STEPS, ORDER } from '../data/client-data';
import { POManager } from '../page-object/client/POManager';

// Task 18c: client - order

test.beforeEach(async ({ page }) => {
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
});

// 18c-1
test('Added products are shown in the cart', async ({ page }) => {
    const poManager = new POManager(page);

    for (const product of CART_STEPS) {
        const productName = product.name;
        const cartCount = product.cartCount;

        // add the product
        await poManager.dashboardPage.addToCart(productName);

        // check: the "added" message is visible
        await expect(poManager.dashboardPage.productAddedAlert).toBeVisible();

        // check: the number of products in the cart = number of added products
        await expect(poManager.dashboardPage.cartCount).toHaveText(String(cartCount));
        console.log(`Added '${productName}' -> number at Cart: ${cartCount}`);
    }
    // go to the cart 
    await poManager.dashboardPage.goToCart();

    // check: the URL is the cart
    await expect(page).toHaveURL(poManager.clientCartPage.url);

    // check: every product name is in the cart (loop)
    for (const product of CART_STEPS) {
        const productName = product.name;

        await expect(poManager.clientCartPage.getProduct(productName)).toBeVisible();
    }
    // check: the number of products on the page
    await expect(poManager.clientCartPage.visibleProducts).toHaveCount(CART_STEPS.length);
    console.log(`Number of Cart products is: ${CART_STEPS.length}`);

    // click on the Checkout button
    await poManager.clientCartPage.clickCheckout();
});



// 18c-2
test('order can be placed from the cart', async ({ page }) => {
    const poManager = new POManager(page);

    const productName = CART_STEPS[0].name;
    const cartCount = CART_STEPS[0].cartCount;
    const shortN = ORDER.countryText;
    const countryName = ORDER.country;

    // add one product, go to the cart, click Checkout
    await poManager.dashboardPage.addToCart(productName);

    // check: the "added" message is visible
    await expect(poManager.dashboardPage.productAddedAlert).toBeVisible();

    // check: the number of products in the cart = number of added products
    await expect(poManager.dashboardPage.cartCount).toHaveText(String(cartCount));
    console.log(`Added '${productName}' -> number at Cart: ${cartCount}`);

    // go to the cart 
    await poManager.dashboardPage.goToCart();

    // check: the URL is the cart
    await expect(page).toHaveURL(poManager.clientCartPage.url);

    // check: that the product is visible on the cart page
    await expect(poManager.clientCartPage.getProduct(productName)).toBeVisible();

    // check: the number of products on the page
    await expect(poManager.clientCartPage.visibleProducts).toHaveCount(cartCount);
    console.log(`Number of Cart products is: ${cartCount}`);

    // click on the Checkout button
    await poManager.clientCartPage.clickCheckout();

    // check: the URL is the checkout
    await expect(page).toHaveURL(poManager.ordersPage.url);

    // check: your email is shown on the page
    await expect(poManager.checkOutPage.email).toHaveText(USER.email);

    // select the country
    await poManager.checkOutPage.selectCountry(shortN, countryName);

    // place the order
    await poManager.checkOutPage.placeOrder();
});



// 18c-3
test('after the order the thank-you page shows the order number', async ({ page }) => {
    const poManager = new POManager(page);

    const productName = CART_STEPS[0].name;
    const cartCount = CART_STEPS[0].cartCount;
    const countryText = ORDER.countryText;
    const countryName = ORDER.country;

    // add one product, go to the cart, click Checkout
    await poManager.dashboardPage.addToCart(productName);

    // check: the "added" message is visible
    await expect(poManager.dashboardPage.productAddedAlert).toBeVisible();

    // check: the number of products in the cart = number of added products
    await expect(poManager.dashboardPage.cartCount).toHaveText(String(cartCount));
    console.log(`Added '${productName}' -> number at Cart: ${cartCount}`);

    // go to the cart 
    await poManager.dashboardPage.goToCart();

    // check: the URL is the cart
    await expect(page).toHaveURL(poManager.clientCartPage.url);

    // check: that the product is visible on the cart page
    await expect(poManager.clientCartPage.getProduct(productName)).toBeVisible();

    // check: the number of products on the page
    await expect(poManager.clientCartPage.visibleProducts).toHaveCount(cartCount);
    console.log(`Number of Cart products is: ${cartCount}`);

    // click on the Checkout button
    await poManager.clientCartPage.clickCheckout();

    // check: the URL is the checkout
    await expect(page).toHaveURL(poManager.ordersPage.url);

    // check: your email is shown on the page
    await expect(poManager.checkOutPage.email).toHaveText(USER.email);

    // select the country
    await poManager.checkOutPage.selectCountry(countryText, countryName);

    // place the order
    await poManager.checkOutPage.placeOrder();

    // check: the URL is the thank-you page
    await expect(page).toHaveURL(poManager.thankYouPage.url);

    // check: message success
    await expect(poManager.thankYouPage.messageSuccess).toBeVisible();

    // check: the thank-you heading is visible
    await expect(poManager.thankYouPage.thankyou).toBeVisible();

    // read the order number (getOrderId)
    const orderId = await poManager.thankYouPage.getOrderId();

    // check: the order number is not empty
    await expect(poManager.thankYouPage.orderId).toBeVisible();

    // check: the order number is not empty
    expect(orderId).not.toBe('');
    expect(orderId.length).toBe(24);
    console.log(orderId.length);

    // console.log the order number
    console.log(`Order Id is: ${orderId}`);
});


// 18c - 4
test('the placed order is found in the orders list', async ({ page }) => {
    const poManager = new POManager(page);

    const productName = CART_STEPS[0].name;
    const cartCount = CART_STEPS[0].cartCount;
    const countryText = ORDER.countryText;
    const countryName = ORDER.country;

    // add one product, go to the cart, click Checkout
    await poManager.dashboardPage.addToCart(productName);

    // check: the "added" message is visible
    await expect(poManager.dashboardPage.productAddedAlert).toBeVisible();

    // check: the number of products in the cart = number of added products
    await expect(poManager.dashboardPage.cartCount).toHaveText(String(cartCount));
    console.log(`Added '${productName}' -> number at Cart: ${cartCount}`);

    // go to the cart 
    await poManager.dashboardPage.goToCart();

    // check: the URL is the cart
    await expect(page).toHaveURL(poManager.clientCartPage.url);

    // check: that the product is visible on the cart page
    await expect(poManager.clientCartPage.getProduct(productName)).toBeVisible();

    // check: the number of products on the page
    await expect(poManager.clientCartPage.visibleProducts).toHaveCount(cartCount);
    console.log(`Number of Cart products is: ${cartCount}`);

    // click on the Checkout button
    await poManager.clientCartPage.clickCheckout();

    // check: the URL is the checkout
    await expect(page).toHaveURL(poManager.ordersPage.url);

    // check: your email is shown on the page
    await expect(poManager.checkOutPage.email).toHaveText(USER.email);

    // select the country
    await poManager.checkOutPage.selectCountry(countryText, countryName);

    // place the order
    await poManager.checkOutPage.placeOrder();

    // check: the URL is the thank-you page
    await expect(page).toHaveURL(poManager.thankYouPage.url);

    // check: message success
    await expect(poManager.thankYouPage.messageSuccess).toBeVisible();

    // check: the thank-you heading is visible
    await expect(poManager.thankYouPage.thankyou).toBeVisible();

    // read the order number (getOrderId)
    const orderId = await poManager.thankYouPage.getOrderId();

    // check: the order number is not empty
    await expect(poManager.thankYouPage.orderId).toBeVisible();

    // check: the order number is not empty
    expect(orderId).not.toBe('');
    expect(orderId.length).toBe(24);
    console.log(orderId.length);

    // console.log the order number
    console.log(`Order Id is: ${orderId}`);

    // go to the orders page
    await poManager.thankYouPage.goToOrders();

    // check: the URL is the orders page 
    await expect(page).toHaveURL(poManager.ordersPage.urlMyOrders);

    // check: the row with orderId is visible
    await expect(poManager.ordersPage.getRow(orderId)).toBeVisible();

    // click View in that row
    await poManager.ordersPage.viewOrder(orderId);

    // check: the URL is the order details page
    await expect(page).toHaveURL(poManager.orderDetailsPage.url);

    // check: the order details show the same orderId
    await expect(poManager.orderDetailsPage.orderIdText).toHaveText(orderId);
});