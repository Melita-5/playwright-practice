//@ts-check
import { test, expect } from '@playwright/test';
import { GreenKartPage } from '../page-object/greenkart/GreenKartPage';
import { TopDealsPage } from '../page-object/greenkart/TopDealsPage';
import { TOP_DEALS_TABLE_ROWS, PAGINATION_STEPS, SORT_STEPS, TOP_DEALS_PRODUCTS } from '../data/greenkart-data';
import { getSortOrder } from '../utils/sort-utils';
import { openTopDeals } from '../utils/open-pages';



test.beforeEach(async ({ page }) => {
    const greenKart = new GreenKartPage(page);
    await greenKart.goto();
})

//Task 17: Top Deals (tabela)

// 17a
test('Top Deals opens in a new tab', async ({ page }) => {
    const greenKart = new GreenKartPage(page);


    // click "Top Deals" and catch the NEW tab
    const newPage = await greenKart.openTopDeals();

    // new tab
    const topDeals = new TopDealsPage(newPage);
    const firstRow = TOP_DEALS_TABLE_ROWS[0].rowsPerPage;

    // check: the URL of the new tab
    await expect(newPage).toHaveURL(topDeals.urlTopDeal);

    // check: the table has rows
    await expect(topDeals.topDealsRows).toHaveCount(firstRow);
});

// 17b
test('Page size changes the number of rows in the table', async ({ page }) => {
    const topDeals = await openTopDeals(page);

    // check: the URL of the new tab
    await expect(topDeals.page).toHaveURL(topDeals.urlTopDeal);

    // check: how many products per rows are visible
    for (const row of TOP_DEALS_TABLE_ROWS) {
        const rowNumber = row.rowsPerPage;
        const numberOfItems = row.items;
        await topDeals.pageSize.selectOption(String(rowNumber));

        // check: the page size number
        await expect(topDeals.pageSize).toHaveValue(String(rowNumber));

        // check: the table rows of displayed items
        await expect(topDeals.topDealsRows).toHaveCount(numberOfItems);
        console.log(`There are '${numberOfItems}' rows in table if you set the page size on '${rowNumber}'!`);
    }
});


//17c
test('Pagination buttons change the page and their state', async ({ page }) => {
    const topDeals = await openTopDeals(page);

    // check: the URL of the new tab
    await expect(topDeals.page).toHaveURL(topDeals.urlTopDeal);

    for (const step of PAGINATION_STEPS) {
        const button = step.click;
        const firstName = step.firstName;
        const back = step.backEnabled;
        const forward = step.forwardEnabled;

        // click the pagination button
        await topDeals.getPageButton(button).click();
        console.log(`Clicked on '${button}' button!`);

        // check: the first name in the table
        await expect(topDeals.nameCells.first()).toHaveText(firstName);
        console.log(`The first name in the table is '${firstName}'!`);

        // check: can you move backward (First, Previous)
        await expect(topDeals.getPageButton('First')).toBeEnabled({ enabled: back });
        console.log(`The 'First' button is ${back ? 'enabled' : 'disabled'}!`);

        await expect(topDeals.getPageButton('Previous')).toBeEnabled({ enabled: back });
        console.log(`The 'Previous' button is ${back ? 'enabled' : 'disabled'}!`);

        // check: can you move forward (Next, Last)
        await expect(topDeals.getPageButton('Next')).toBeEnabled({ enabled: forward });
        console.log(`The 'Next' button is ${forward ? 'enabled' : 'disabled'}!`);

        await expect(topDeals.getPageButton('Last')).toBeEnabled({ enabled: forward });
        console.log(`The 'Last' button is ${forward ? 'enabled' : 'disabled'}!`);
    }
});



// 17d sort by name 
test('Clicking "Veg/fruit name" sorts the names alphabetically', async ({ page }) => {
    const topDeals = await openTopDeals(page);

    // check: the URL of the new tab
    await expect(topDeals.page).toHaveURL(topDeals.urlTopDeal);

    for (const step of SORT_STEPS) {
        const clicks = step.clicks;
        const order = step.order;
        const stepSort = step.ariaSort;
        for (let i = 0; i < clicks; i++) {

            // click the column header "Veg/fruit name"
            await topDeals.clickVegFruitHeader();
        }
        await expect(topDeals.vegFruitHeader).toHaveAttribute('aria-sort', stepSort);
        const cellText = await topDeals.nameCells.allTextContents();
        console.log(`The cell names are: ${cellText}`);

        // check: the list is sorted A -> Z 
        expect(getSortOrder(cellText)).toBe(order);
        console.log(`'${cellText}' has '${order}' if you click ${clicks}`);
    }
});


// 17f
for (const product of TOP_DEALS_PRODUCTS) {
    const name = product.name;
    const nextClick = product.nextClicks;
    const price = product.price;
    const productDiscount = product.discount;

    test(`Price of "${name}" is found across pages`, async ({ page }) => {
        // open Top Deals
        const topDeals = await openTopDeals(page);
        const row = topDeals.getRow(name);

        // check: the URL of the new tab
        await expect(topDeals.page).toHaveURL(topDeals.urlTopDeal);

        // go through the pages until the product is shown (returns the number of Next clicks)
        const clicks = await topDeals.goToProduct(name);

        // check: the row is visible
        await expect(row).toBeVisible();

        // check: number of clicks = nextClicks
        expect(clicks).toBe(nextClick);
        console.log(`Number of clicks is ${clicks} and number from data is ${nextClick}!`);

        // check: price and discount price (cells in the row)
        await expect(row.locator('td').nth(1)).toHaveText(String(price));
        await expect(row.locator('td').nth(2)).toHaveText(String(productDiscount));
        console.log(`The product ${name} costs ${price} and with discount ${productDiscount}!`);
    });
}

