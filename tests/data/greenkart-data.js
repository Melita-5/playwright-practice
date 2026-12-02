export const BASE_URL = 'https://rahulshettyacademy.com/seleniumPractise/#/';
export const URL_CART = `${BASE_URL}cart`;
export const URL_TOP_DEAL = `${BASE_URL}offers`;

// number of products on the page at the start (from the manual check)
export const ALL_PRODUCTS_COUNT = 30;

// fill in expectedCount from your manual check
export const SEARCHES = [
    { term: 'ca', expectedCount: 4, expectedTotal: 826, names: ['Cauliflower', 'Carrot', 'Capsicum', 'Cashews'] },
    { term: 'be', expectedCount: 5, expectedTotal: 502, names: ['Cucumber', 'Beetroot', 'Beans', 'Raspberry', 'Strawberry'] },
    { term: 'ap', expectedCount: 3, expectedTotal: 192, names: ['Capsicum', 'Apple', 'Grapes'] },
    { term: 're', expectedCount: 1, expectedTotal: 950, names: ['Nuts Mixture'] },
    { term: 'ro', expectedCount: 4, expectedTotal: 283, names: ['Brocolli', 'Beetroot', 'Carrot', 'Mushroom'] },
    { term: 'tom', expectedCount: 1, expectedTotal: 16, names: ['Tomato'] },
];

// search with no result
export const NO_MATCH = {
    term: 'xyz', message: 'Sorry, no products matched your search!'
};

// bonus: product names for "ca" without the weight
export const CA_NAMES = ['Cauliflower', 'Carrot', 'Capsicum', 'Cashews'];

// case insensitive
export const SEARCHES_INSENSITIVE = [
    { term: 'ca', expectedCount: 4, names: ['Cauliflower', 'Carrot', 'Capsicum', 'Cashews'] },
    { term: 'CA', expectedCount: 4, names: ['Cauliflower', 'Carrot', 'Capsicum', 'Cashews'] }
]

// for cart test
export const CART = [
    { name: 'Tomato', expectedCards: 1, addedItems: 1, price: 16, sum: 16 },
    { name: 'Carrot', expectedCards: 1, addedItems: 2, price: 56, sum: 72 },
    { name: 'Beans', expectedCards: 1, addedItems: 3, price: 82, sum: 154 }
];

export const QUANTITY_ORDER = [
    { name: 'Tomato', quantity: 3, cards: 1, addedItems: 1, price: 16, sum: 48 },
]

export const PROMO = {
    products: [
        { name: 'Tomato' },
        { name: 'Carrot' }
    ],
    total: 72,
    valid: {
        code: 'rahulshettyacademy',
        message: 'Code applied ..!',
        discount: '10%',
        totalAfterDiscount: 64.8,
    },

    invalid: {
        code: 'test',
        message: 'Invalid code ..!',
        discount: '0%',
        totalAfterDiscount: 72,
    },
};

// for top deals tests
export const TOP_DEALS_TABLE_ROWS = [
    { rowsPerPage: 5, items: 5 },
    { rowsPerPage: 10, items: 10 },
    { rowsPerPage: 20, items: 19 }
];

export const PAGINATION_STEPS = [
    { click: 'Next', firstName: 'Pineapple', backEnabled: true, forwardEnabled: true },
    { click: 'Last', firstName: 'Beans', backEnabled: true, forwardEnabled: false },
    { click: 'Previous', firstName: 'Chocolate', backEnabled: true, forwardEnabled: true },
    { click: 'First', firstName: 'Wheat', backEnabled: false, forwardEnabled: true },
    { click: '3', firstName: 'Chocolate', backEnabled: true, forwardEnabled: true },
];

export const SORT_STEPS = [
    { clicks: 0, order: 'Descending', ariaSort: 'descending' },   // start: no click
    { clicks: 1, order: 'Ascending', ariaSort: 'ascending' },    // +1 click
    { clicks: 1, order: 'Descending', ariaSort: 'descending' },   // +1 click again
];


export const TOP_DEALS_PRODUCTS = [
    { name: 'Rice', nextClicks: 0, price: 37, discount: 46, },
    { name: 'Cherry', nextClicks: 2, price: 93, discount: 88 },
    { name: 'Banana', nextClicks: 3, price: 87, discount: 77 }
];