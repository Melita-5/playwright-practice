// node js-practice/while-switch.mjs

// ============================================================
// PART 1: WHILE
// ============================================================

console.log('---- W1: countdown');
// Use a while loop to print the numbers from 5 down to 1.
// After the loop, print "Start!".
// Use only ONE variable (number = 5) - the program must count by itself.
// Expected:
// 5
// 4
// 3
// 2
// 1
// Start!

let number = 5;
while (number >= 1) {
    console.log(number);
    number--;
}
console.log('Start!')


console.log('---- W2: how many numbers to go over 50?');
// Add 1 + 2 + 3 + ... and stop when the sum is greater than 50.
// Print how many numbers you added and what the sum is.
// Patterns: sum + count. You don't know how many rounds -> while.
// Expected:
// Numbers: 10, sum: 55

let count = 0;
let sum = 0;

while (sum <= 50) {
    count++;
    sum = count + sum;
    console.log(count + ' round give the result: ' + sum);
}
console.log(`Numbers: ${count}, sum: ${sum}`);



console.log('---- W3: find a name in a list');
// const names = ['Wheat', 'Tomato', 'Strawberry', 'Rice', 'Potato'];
// Use while and an index i to find the position of a name.
// If the name is not in the list, the result is -1.
// Two conditions with &&: not found yet AND not at the end of the list (safety).
// Expected:
// Rice is at index 3
// Pizza is at index -1

const names = ['Wheat', 'Tomato', 'Strawberry', 'Rice', 'Potato'];
const searchNames = ['Rice', 'Pizza'];

for (const name of searchNames) {
    let j = 0;
    while (j < names.length && names[j] !== name) {
        j++;
    }
    if (j < names.length) {
        console.log(`${name} is at index ${j}`);
    } else {
        console.log(`${name} is at index -1`);
    }
}




console.log('---- W4: pages (like 17f, without the browser)');

const pages = [
    ['Wheat', 'Tomato', 'Strawberry', 'Rice', 'Potato'],
    ['Pineapple', 'Orange', 'Mango', 'Guava', 'Dragon fruit'],
    ['Chocolate', 'Cherry', 'Cheese', 'Carrot', 'Brinjal'],
    ['Beans', 'Banana', 'Apple', 'Almond'],
];

// Write a function findPage(name).
// Start on the first page and go to the next page WHILE the name is not on
// the current page AND there is a next page.
// Return how many "Next" clicks were needed.

// Expected:
// Rice: 0
// Cherry: 2
// Banana: 3
const names2 = ['Rice', 'Cherry', 'Banana'];

for (const name of names2) {
    function findPage(name) {
        let page = 0;
        let clicks = 0;

        while (page < pages.length - 1 && !pages[page].includes(name)) {
            clicks++;
            page++;
        }
        console.log(`${name}: ${clicks}`);
        return clicks;

    }
    findPage(name);
}



// ============================================================
// PART 2: SWITCH
// ============================================================

console.log('---- S1: day of the week');
// Write a function dayName(number) that returns the name of the day
// (1 = Monday ... 7 = Sunday). For any other number return 'Unknown'.
// Expected (for 1, 7 and 9):
// Monday
// Sunday
// Unknown

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9]

function dayName(number) {
    switch (number) {
        case 1:
            return 'Monday';
        case 2:
            return 'Tuesday';
        case 3:
            return 'Wednesday';
        case 4:
            return 'Thursday';
        case 5:
            return 'Friday';
        case 6:
            return 'Saturday';
        case 7:
            return 'Sunday';
        default:
            return 'Unknown';
    }
}

for (const number of numbers) {
    console.log(dayName(number));
}


console.log('---- S2: pagination button');
// // Write a function describeButton(name) that returns what the button does:
// // 'First'    -> 'go to the first page'
// // 'Previous' -> 'go one page back'
// // 'Next'     -> 'go one page forward'
// // 'Last'     -> 'go to the last page'
// // anything else (a page number) -> 'go to page ' + name
// // Expected (for 'Next' and '3'):
// // go one page forward
// // go to page 3
const buttons = ['First', 'Previous', 'Next', 'Last', '1', '2', '3', '4'];

function describeButton(name) {
    switch (name) {
        case 'First':
            return 'go to the first page';
        case 'Previous':
            return 'go one page back';
        case 'Next':
            return 'go one page forward';
        case 'Last':
            return 'go to the last page';
        default:
            return 'go to page ' + name;
    }
}
for (const button of buttons) {
    console.log(describeButton(button));
}


console.log('---- S3: sort arrow');
import { getSortOrder } from '../tests/utils/sort-utils.js';
// // Write a function sortArrow(order) for the result of your getSortOrder:
// // 'Ascending'  -> 'A -> Z'
// // 'Descending' -> 'Z -> A'
// // anything else -> '?'
// // Import getSortOrder from tests/utils/sort-utils.js and use it on pages[0].
// // Expected:
// // Z -> A

const order = getSortOrder(pages[0]);

function sortArrow(order) {
    switch (order) {
        case 'Ascending':
            return 'A -> Z';
        case 'Descending':
            return 'Z -> A'
        default:
            return '?';
    }
}
console.log(sortArrow(order));



// ============================================================
// PART 3: WHILE + SWITCH
// ============================================================

console.log('---- WS: pagination simulation');
// Start on page 1.
// Use WHILE with an index to go through all clicks.
// Use SWITCH to calculate the new page after every click.
// The page can not be less than 1 or more than LAST_PAGE.
// Hint: for a page number ('3') use default and Number(...).
// Expected:
// Start: page 1
// Next -> page 2
// Next -> page 3
// Last -> page 4
// Previous -> page 3
// First -> page 1
// 3 -> page 3

const clicks = ['Next', 'Next', 'Last', 'Previous', 'First', '3'];
let page = 1;
let i = 0;
const LAST_PAGE = 4;

while (i < clicks.length) {
    switch (clicks[i]) {
        case 'Next':
            page++;
            break;
        case 'Last':
            page = LAST_PAGE;
            break;
        case 'First':
            page = 1;
            break;
        case 'Previous':
            page--;
            break;
        default:
            page = Number(clicks[i]);
    }
    // checking 
    if (page < 1) {
        page = 1
    }
    if (page > LAST_PAGE) {
        page = LAST_PAGE;
    }

    console.log(`${clicks[i]} -> page ${page}`);
    i++;
}




// ============================================================
// PART 4: MIX
// ============================================================

console.log('---- E1  WHILE + ARRAY');

const fruits = ['Apple', 'Banana', 'Cherry', 'Mango'];
let b = 0;

while (b < fruits.length) {
    console.log(`${fruits[b]}`);
    b++;
}


console.log('---- E2  WHILE + includes');

const pagesF = [
    ['Apple', 'Banana'],
    ['Cherry', 'Mango'],
    ['Orange', 'Pear']
];

const name = 'Mango';
let pageF = 0;
let clicksF = 0;

while (pageF < pagesF.length - 1 && !pagesF[pageF].includes(name)) {
    pageF++;
    clicksF++;
}
console.log(`Clicks: ${clicksF}`);



console.log('---- E3  SWITCH');

// Kaj bo izpisala funkcija?
function describeButtonN(name) {
    switch (name) {
        case 'Next':
            return 'Forward';
        case 'Previous':
            return 'Back';
        default:
            return 'Page ' + name;
    }
}

console.log(describeButtonN('3'));




console.log('---- E4  SWITCH');

const buttons1 = ['Next', 'First', 'Last', 'Home', 'Previous'];

for (const buttonName of buttons1) {
    function describeButton1(buttonName) {
        switch (buttonName) {
            case 'First':
                return 'First page';
            case 'Previous':
                return 'Previous page';
            case 'Next':
                return 'Next page';
            case 'Last':
                return 'Last page';
            default:
                return 'Unknown button';
        }
    }
    console.log(describeButton1(buttonName));
}


console.log('---- E5  for + SWITCH');
const buttons2 = ['Next', 'Next', 'Previous', 'First', 'Last', 'Home'];
let page2 = 1;

for (const button2 of buttons2) {
    switch (button2) {
        case 'Next':
            page2++;
            break;
        case 'Previous':
            page2--;
            break;
        case 'First':
            page2 = 1;
            break;
        case 'Last':
            page2 = 5;
            break;
        default:
            break;
    }
    console.log(`page ${page2}`);
} if (page2 < 1) {
    page2 = 1;
} if (page2 > 5) {
    page2 = 5;
}

console.log('---- E6  while + SWITCH');
const clicksA = ['Next', 'Next', 'Previous', 'Last', 'First', 'Next'];

let pageA = 1;
const LAST_PAGE_A = 4;
let a = 0;

while (a < clicksA.length) {
    switch (clicks[a]) {
        case 'Next':
            pageA++;
            break;
        case 'Previous':
            pageA--;
            break;
        case 'First':
            pageA = 1;
            break;
        case 'Last':
            pageA = LAST_PAGE_A;
            break;
        default:
            break;
    }
    console.log(`Page is ${pageA}`)
    a++;
    if (pageA < 1) { pageA = 1 }
    if (pageA > 4) { pageA = LAST_PAGE_A }
}


