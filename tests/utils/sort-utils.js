//@ts-check

// returns 'Ascending', 'Descending' or 'Unsorted'
// pattern: flag (two flags)
/** @param {string[]} list */
export function getSortOrder(list) {
    let ascending = true;
    let descending = true;

    for (let i = 1; i < list.length; i++) {
        if (list[i - 1] > list[i]) {
            ascending = false;
        }
        if (list[i - 1] < list[i]) {
            descending = false;
        }
    }
    return ascending ? 'Ascending' :
        descending ? 'Descending' :
            'Unsorted';
}