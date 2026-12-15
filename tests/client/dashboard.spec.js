//@ts-check
import { test, expect } from '../fixtures/client-fixtures';
import { CART_PRODUCTS, CART_STEPS, CART_ONE_PRODUCT } from '../data/client-data';

// Task 18b: client - dashboard


// 18b-1
test('One product can be added to the cart', async ({ loggedIn }) => {

    const dashboardPage = loggedIn.dashboardPage;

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
    test.only(`Product ${product.name} is added to the cart`, async ({ loggedIn }) => {
        console.log('Run test');
        const dashboardPage = loggedIn.dashboardPage;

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
test('Several products are added one by one and the number at Cart grows', async ({ loggedIn }) => {

    const dashboardPage = loggedIn.dashboardPage;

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
test('The same product added twice is counted only once', async ({ loggedIn }) => {

    const dashboardPage = loggedIn.dashboardPage;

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