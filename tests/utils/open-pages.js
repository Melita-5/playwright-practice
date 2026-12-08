//@ts-check

import { expect } from '@playwright/test';
import { TOP_DEALS_TABLE_ROWS } from '../data/greenkart-data';
import { TopDealsPage } from '../page-object/greenkart/TopDealsPage';
import { GreenKartPage } from '../page-object/greenkart/GreenKartPage';


// opens Top Deals in a new tab and returns its remote (ready to use)
/** @param {import('@playwright/test').Page} page */
export async function openTopDeals(page) {

    // GreenKart remote
    const greenKart = new GreenKartPage(page);

    // open Top Deals -> new tab
    const newPage = await greenKart.openTopDeals();

    // Top Deals remote for the new tab
    const topDeals = new TopDealsPage(newPage);

    // Top Deals remote for the new tab
    const firstRow = TOP_DEALS_TABLE_ROWS[0].rowsPerPage;

    // wait until the table has rows
    await expect(topDeals.topDealsRows).toHaveCount(firstRow);

    // return the Top Deals remote
    return topDeals;
}