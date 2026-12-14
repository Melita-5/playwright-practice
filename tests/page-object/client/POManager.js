//@ts-check

import { LoginPage } from './LoginPage';
import { DashboardPage } from './DashboardPage';
import { ClientCartPage } from './ClientCartPage';
import { CheckOutPage } from './CheckOutPage';
import { OrderDetailsPage } from './OrderDetailsPage';
import { OrdersPage } from './OrdersPage';
import { ThankYouPage } from './ThankYouPage';

export class POManager {

    /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.clientCartPage = new ClientCartPage(page);
        this.checkOutPage = new CheckOutPage(page);
        this.orderDetailsPage = new OrderDetailsPage(page);
        this.ordersPage = new OrdersPage(page);
        this.thankYouPage = new ThankYouPage(page);
    }
}