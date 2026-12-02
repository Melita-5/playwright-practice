//@ts-check
import { URL_TOP_DEAL } from '../data/greenkart-data';


export class TopDealsPage {

    /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        this.page = page;
        this.urlTopDeal = URL_TOP_DEAL;
        this.topDealsRows = page.locator('tbody tr').filter({ visible: true });
        this.pageSize = page.getByRole('combobox', { name: 'Page size:' });
        this.vegFruitHeader = page.getByRole('columnheader', { name: 'Veg/fruit name' });
        this.pagination = page.locator('ul.pagination');
        this.table = page.locator('tbody:visible');
        this.nameCells = this.table.locator('td:nth-child(1)');
    }


    /** @param {string} name */
    getPageButton(name) {
        return this.pagination.getByRole('button', { name: name });
    }

    /** @param {string} name */
    getRowData(name) {
        return this.table.getByRole('cell', { name: name });
    }

    async clickVegFruitHeader() {
        await this.vegFruitHeader.click()
    }
}
