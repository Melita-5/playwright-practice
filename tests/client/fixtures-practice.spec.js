import { test, expect } from '../fixtures/client-fixtures';
import { CART_PRODUCTS } from '../data/client-data';


test('F2: dashboard fixture adds a product', async ({ dashboard }) => {

    const productName = CART_PRODUCTS[0].name;
    const cartCount = CART_PRODUCTS[0].cartCount;

    // add the first product from CART_PRODUCTS
    await dashboard.addToCart(productName);

    // check: the "added" message is visible
    await expect(dashboard.productAddedAlert).toBeVisible();

    // check: the number at Cart is 1
    await expect(dashboard.cartCount).toHaveText(String(cartCount));
});


test('F3: cart already has a product', async ({ cartWithProduct }) => {
    const productName = CART_PRODUCTS[0].name;
    const cartCount = CART_PRODUCTS[0].cartCount;
    const clientCartPage = cartWithProduct;

    // check: that the product is visible on the cart page
    await expect(clientCartPage.getProduct(productName)).toBeVisible();

    // check: the number of products on the page
    await expect(clientCartPage.visibleProducts).toHaveCount(cartCount);
});



test('F4: a new order is in the orders list', async ({ loggedIn, orderId }) => {
    const ordersPage = loggedIn.ordersPage;
    const orderDetailsPage = loggedIn.orderDetailsPage;

    // go to the orders page
    await loggedIn.thankYouPage.goToOrders();

    // check: the URL is the orders page 
    await expect(loggedIn.page).toHaveURL(ordersPage.urlMyOrders);

    // check: the row with orderId is visible
    await expect(ordersPage.getRow(orderId)).toBeVisible();

    // click View in that row
    await ordersPage.viewOrder(orderId);

    // check: the URL is the order details page
    await expect(loggedIn.page).toHaveURL(orderDetailsPage.url);

    // check: the order details show the same orderId
    await expect(orderDetailsPage.orderIdText).toHaveText(orderId);
});
