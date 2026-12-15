//@ts-check
import { test, expect } from '../fixtures/client-fixtures';
import { USER, CART_STEPS, ORDER } from '../data/client-data';

// Task 18c: client - order

// 18c-1
test('Added products are shown in the cart', async ({ loggedIn }) => {

    for (const product of CART_STEPS) {
        const productName = product.name;
        const cartCount = product.cartCount;

        // add the product
        await loggedIn.dashboardPage.addToCart(productName);

        // check: the "added" message is visible
        await expect(loggedIn.dashboardPage.productAddedAlert).toBeVisible();

        // check: the number of products in the cart = number of added products
        await expect(loggedIn.dashboardPage.cartCount).toHaveText(String(cartCount));
        console.log(`Added '${productName}' -> number at Cart: ${cartCount}`);
    }
    // go to the cart 
    await loggedIn.dashboardPage.goToCart();

    // check: the URL is the cart
    await expect(loggedIn.page).toHaveURL(loggedIn.clientCartPage.url);

    // check: every product name is in the cart (loop)
    for (const product of CART_STEPS) {
        const productName = product.name;

        await expect(loggedIn.clientCartPage.getProduct(productName)).toBeVisible();
    }
    // check: the number of products on the page
    await expect(loggedIn.clientCartPage.visibleProducts).toHaveCount(CART_STEPS.length);
    console.log(`Number of Cart products is: ${CART_STEPS.length}`);

    // click on the Checkout button
    await loggedIn.clientCartPage.clickCheckout();
});



// 18c-2
test('order can be placed from the cart', async ({ loggedIn }) => {

    const productName = CART_STEPS[0].name;
    const cartCount = CART_STEPS[0].cartCount;
    const shortN = ORDER.countryText;
    const countryName = ORDER.country;

    // add one product, go to the cart, click Checkout
    await loggedIn.dashboardPage.addToCart(productName);

    // check: the "added" message is visible
    await expect(loggedIn.dashboardPage.productAddedAlert).toBeVisible();

    // check: the number of products in the cart = number of added products
    await expect(loggedIn.dashboardPage.cartCount).toHaveText(String(cartCount));
    console.log(`Added '${productName}' -> number at Cart: ${cartCount}`);

    // go to the cart 
    await loggedIn.dashboardPage.goToCart();

    // check: the URL is the cart
    await expect(loggedIn.page).toHaveURL(loggedIn.clientCartPage.url);

    // check: that the product is visible on the cart page
    await expect(loggedIn.clientCartPage.getProduct(productName)).toBeVisible();

    // check: the number of products on the page
    await expect(loggedIn.clientCartPage.visibleProducts).toHaveCount(cartCount);
    console.log(`Number of Cart products is: ${cartCount}`);

    // click on the Checkout button
    await loggedIn.clientCartPage.clickCheckout();

    // check: the URL is the checkout
    await expect(loggedIn.page).toHaveURL(loggedIn.ordersPage.url);

    // check: your email is shown on the page
    await expect(loggedIn.checkOutPage.email).toHaveText(USER.email);

    // select the country
    await loggedIn.checkOutPage.selectCountry(shortN, countryName);

    // place the order
    await loggedIn.checkOutPage.placeOrder();
});



// 18c-3
test('after the order the thank-you page shows the order number', async ({ loggedIn }) => {

    const productName = CART_STEPS[0].name;
    const cartCount = CART_STEPS[0].cartCount;
    const countryText = ORDER.countryText;
    const countryName = ORDER.country;

    // add one product, go to the cart, click Checkout
    await loggedIn.dashboardPage.addToCart(productName);

    // check: the "added" message is visible
    await expect(loggedIn.dashboardPage.productAddedAlert).toBeVisible();

    // check: the number of products in the cart = number of added products
    await expect(loggedIn.dashboardPage.cartCount).toHaveText(String(cartCount));
    console.log(`Added '${productName}' -> number at Cart: ${cartCount}`);

    // go to the cart 
    await loggedIn.dashboardPage.goToCart();

    // check: the URL is the cart
    await expect(loggedIn.page).toHaveURL(loggedIn.clientCartPage.url);

    // check: that the product is visible on the cart page
    await expect(loggedIn.clientCartPage.getProduct(productName)).toBeVisible();

    // check: the number of products on the page
    await expect(loggedIn.clientCartPage.visibleProducts).toHaveCount(cartCount);
    console.log(`Number of Cart products is: ${cartCount}`);

    // click on the Checkout button
    await loggedIn.clientCartPage.clickCheckout();

    // check: the URL is the checkout
    await expect(loggedIn.page).toHaveURL(loggedIn.ordersPage.url);

    // check: your email is shown on the page
    await expect(loggedIn.checkOutPage.email).toHaveText(USER.email);

    // select the country
    await loggedIn.checkOutPage.selectCountry(countryText, countryName);

    // place the order
    await loggedIn.checkOutPage.placeOrder();

    // check: the URL is the thank-you page
    await expect(loggedIn.page).toHaveURL(loggedIn.thankYouPage.url);

    // check: message success
    await expect(loggedIn.thankYouPage.messageSuccess).toBeVisible();

    // check: the thank-you heading is visible
    await expect(loggedIn.thankYouPage.thankyou).toBeVisible();

    // read the order number (getOrderId)
    const orderId = await loggedIn.thankYouPage.getOrderId();

    // check: the order number is not empty
    await expect(loggedIn.thankYouPage.orderId).toBeVisible();

    // check: the order number is not empty
    expect(orderId).not.toBe('');
    expect(orderId.length).toBe(24);
    console.log(orderId.length);

    // console.log the order number
    console.log(`Order Id is: ${orderId}`);
});


// 18c - 4
test('the placed order is found in the orders list', async ({ loggedIn }) => {

    const productName = CART_STEPS[0].name;
    const cartCount = CART_STEPS[0].cartCount;
    const countryText = ORDER.countryText;
    const countryName = ORDER.country;

    // add one product, go to the cart, click Checkout
    await loggedIn.dashboardPage.addToCart(productName);

    // check: the "added" message is visible
    await expect(loggedIn.dashboardPage.productAddedAlert).toBeVisible();

    // check: the number of products in the cart = number of added products
    await expect(loggedIn.dashboardPage.cartCount).toHaveText(String(cartCount));
    console.log(`Added '${productName}' -> number at Cart: ${cartCount}`);

    // go to the cart 
    await loggedIn.dashboardPage.goToCart();

    // check: the URL is the cart
    await expect(loggedIn.page).toHaveURL(loggedIn.clientCartPage.url);

    // check: that the product is visible on the cart page
    await expect(loggedIn.clientCartPage.getProduct(productName)).toBeVisible();

    // check: the number of products on the page
    await expect(loggedIn.clientCartPage.visibleProducts).toHaveCount(cartCount);
    console.log(`Number of Cart products is: ${cartCount}`);

    // click on the Checkout button
    await loggedIn.clientCartPage.clickCheckout();

    // check: the URL is the checkout
    await expect(loggedIn.page).toHaveURL(loggedIn.ordersPage.url);

    // check: your email is shown on the page
    await expect(loggedIn.checkOutPage.email).toHaveText(USER.email);

    // select the country
    await loggedIn.checkOutPage.selectCountry(countryText, countryName);

    // place the order
    await loggedIn.checkOutPage.placeOrder();

    // check: the URL is the thank-you page
    await expect(loggedIn.page).toHaveURL(loggedIn.thankYouPage.url);

    // check: message success
    await expect(loggedIn.thankYouPage.messageSuccess).toBeVisible();

    // check: the thank-you heading is visible
    await expect(loggedIn.thankYouPage.thankyou).toBeVisible();

    // read the order number (getOrderId)
    const orderId = await loggedIn.thankYouPage.getOrderId();

    // check: the order number is not empty
    await expect(loggedIn.thankYouPage.orderId).toBeVisible();

    // check: the order number is not empty
    expect(orderId).not.toBe('');
    expect(orderId.length).toBe(24);
    console.log(orderId.length);

    // console.log the order number
    console.log(`Order Id is: ${orderId}`);

    // go to the orders page
    await loggedIn.thankYouPage.goToOrders();

    // check: the URL is the orders page 
    await expect(loggedIn.page).toHaveURL(loggedIn.ordersPage.urlMyOrders);

    // check: the row with orderId is visible
    await expect(loggedIn.ordersPage.getRow(orderId)).toBeVisible();

    // click View in that row
    await loggedIn.ordersPage.viewOrder(orderId);

    // check: the URL is the order details page
    await expect(loggedIn.page).toHaveURL(loggedIn.orderDetailsPage.url);

    // check: the order details show the same orderId
    await expect(loggedIn.orderDetailsPage.orderIdText).toHaveText(orderId);
});