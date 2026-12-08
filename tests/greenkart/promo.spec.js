//@ts-check
import { test, expect } from '@playwright/test';
import { ALL_PRODUCTS_COUNT, PROMO } from '../data/greenkart-data'
import { GreenKartPage } from '../page-object/greenkart/GreenKartPage';
import { CartPage } from '../page-object/greenkart/CartPage';

test.beforeEach(async ({ page }) => {
    const greenKart = new GreenKartPage(page);
    await greenKart.goto();
})


// 16a
test('Valid promo code gives the expected discount (without CartPage)', async ({ page }) => {
    const greenKart = new GreenKartPage(page);
    const cartPage = new CartPage(page);

    const total = PROMO.total;

    const validCode = PROMO.valid.code;
    const validMessage = PROMO.valid.message;
    const validDiscount = PROMO.valid.discount;
    const validTotalDiscount = PROMO.valid.totalAfterDiscount;

    // products are loaded before adding to the cart
    await expect(greenKart.visibleProducts).toHaveCount(ALL_PRODUCTS_COUNT);

    for (const product of PROMO.products) {
        const name = product.name;

        // add the product (search + click in THE card with this name)
        await greenKart.addProduct(name);
        console.log(`Added ${name}.`);
    }
    // open the cart page (cart icon -> PROCEED TO CHECKOUT)
    await page.getByRole('img', { name: 'Cart' }).click();
    await expect(page.getByText('PROCEED TO CHECKOUT', { exact: true })).toBeInViewport();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();

    // check that you are on the right page
    await expect(page).toHaveURL(cartPage.url);

    // type the valid code and click Apply
    await page.getByRole('textbox', { name: 'Enter promo code' }).fill(validCode);
    await page.getByRole('button', { name: 'Apply' }).click();

    // check: the message
    await expect(page.getByText(validMessage, { exact: true })).toBeVisible();

    // check: total amount
    await expect(page.locator('.totAmt')).toHaveText(String(total));

    // check: the discount
    await expect(page.getByText(validDiscount, { exact: true })).toBeVisible();

    // check: the total after discount
    await expect(page.getByText(String(validTotalDiscount), { exact: true })).toBeVisible();
});


// 16b-1
test('Valid promo code gives the expected discount', async ({ page }) => {
    const greenKart = new GreenKartPage(page);
    const cartPage = new CartPage(page);

    const total = PROMO.total;

    const validCode = PROMO.valid.code;
    const validMessage = PROMO.valid.message;
    const validDiscount = PROMO.valid.discount;
    const validTotalDiscount = PROMO.valid.totalAfterDiscount;

    // products are loaded before adding to the cart
    await expect(greenKart.visibleProducts).toHaveCount(ALL_PRODUCTS_COUNT);

    for (const product of PROMO.products) {
        const name = product.name;

        // add the product (search + click in THE card with this name)
        await greenKart.addProduct(name);
        console.log(`Added ${name}.`);
    }

    // open the cart preview and check it is open
    await greenKart.openCart();
    await expect(greenKart.cartDialog).toBeVisible();

    // go to the cart page
    await greenKart.goToCheckout();

    // check that you are on the right page
    await expect(page).toHaveURL(cartPage.url);

    // type the valid code and click Apply
    await cartPage.applyPromo(validCode);

    // check: the message
    await expect(cartPage.promoMessage).toHaveText(validMessage);

    // check: total amount
    await expect(cartPage.totalAmount).toHaveText(String(total));

    // check: the discount
    await expect(cartPage.discount).toHaveText(validDiscount);

    // check: the total after discount
    await expect(cartPage.totalAfterDiscount).toHaveText(String(validTotalDiscount));
});


// 16a-2
test('Invalid promo code shows an error and gives no discount', async ({ page }) => {
    const greenKart = new GreenKartPage(page);
    const cartPage = new CartPage(page);

    const total = PROMO.total;

    const invalidCode = PROMO.invalid.code;
    const invalidMessage = PROMO.invalid.message;
    const invalidDiscont = PROMO.invalid.discount;
    const invalidTotalDiscount = PROMO.invalid.totalAfterDiscount;

    // products are loaded before adding to the cart
    await expect(greenKart.visibleProducts).toHaveCount(ALL_PRODUCTS_COUNT);

    for (const product of PROMO.products) {
        const name = product.name;

        // add the product (search + click in THE card with this name)
        await greenKart.addProduct(name);
        console.log(`Added ${name}.`);
    }

    // open the cart preview and check it is open
    await greenKart.openCart();
    await expect(greenKart.cartDialog).toBeVisible();

    // go to the cart page
    await greenKart.goToCheckout();

    // check that you are on the right page
    await expect(page).toHaveURL(cartPage.url);

    // type the valid code and click Apply
    await cartPage.applyPromo(invalidCode);

    // check: the message
    await expect(cartPage.promoMessage).toHaveText(invalidMessage);

    // check: total amount
    await expect(cartPage.totalAmount).toHaveText(String(total));

    // check: the discount
    await expect(cartPage.discount).toHaveText(invalidDiscont);

    // check: the total after discount
    await expect(cartPage.totalAfterDiscount).toHaveText(String(invalidTotalDiscount));
});



