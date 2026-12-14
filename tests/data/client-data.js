// data for the "client" app (rahulshettyacademy.com/client)

import { ThankYouPage } from "../page-object/client/ThankYouPage";

export const USER = {
    email: process.env.CLIENT_EMAIL ?? '',
    password: process.env.CLIENT_PASSWORD ?? '',
};


export const CLIENT_URLS = {
    start: '/client',
    login: /auth\/login/,
    dashboard: '/client/#/dashboard/dash',
    cart: '/client/#/dashboard/cart',
    order: /dashboard\/order/,
    orderDetails: /dashboard\/order-details/,
    thanks: /dashboard\/thanks/,
    myOrders: '/client/#/dashboard/myorders',
};


export const LOGIN_ERRORS = [
    {
        case: 'wrong password',
        email: USER.email,
        password: 'test',
        messages: ['Incorrect email or password.'],
    },
    {
        case: 'wrong email format',
        email: 'test1',
        password: 'test',
        messages: ['*Enter Valid Email'],
    },
    {
        case: 'empty Email field',
        email: '',
        password: 'test',
        messages: ['*Email is required'],
    },
    {
        case: 'empty Password field',
        email: 'test@m.com',
        password: '',
        messages: ['*Password is required'],
    },
    {
        case: 'empty field',
        email: '',
        password: '',
        messages: ['*Email is required', '*Password is required'],

    }
];


export const COUNT_PRODUCTS = { count: 3 };
export const FIRST_PRODUCT = { name: 'ADIDAS ORIGINAL' };


export const CART_PRODUCTS = [
    { name: 'ADIDAS ORIGINAL', cartCount: 1 },
    { name: 'iphone 13 pro', cartCount: 1 },
];


export const CART_STEPS = [
    { name: 'ADIDAS ORIGINAL', cartCount: 1 },
    { name: 'iphone 13 pro', cartCount: 2 },
    { name: 'ZARA COAT 3', cartCount: 3 },
];

export const CART_ONE_PRODUCT = { name: 'ADIDAS ORIGINAL', cartCount: 1 };

export const ORDER = {
    countryText: 'ind',
    country: 'British Indian Ocean Territory',
};
