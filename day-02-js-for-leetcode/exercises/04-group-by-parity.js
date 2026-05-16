/**
 * EXERCISE 4: Group by parity
 *
 * Return an object with two arrays: { evens: [...], odds: [...] }.
 * Use `.filter` twice.
 *
 * Example:
 *   groupByParity([1, 2, 3, 4, 5])
 *     → { evens: [2, 4], odds: [1, 3, 5] }
 */

function groupByParity(nums) {
  // YOUR CODE HERE — use .filter
}

console.log(groupByParity([1, 2, 3, 4, 5]));   // { evens: [2,4], odds: [1,3,5] }
console.log(groupByParity([]));                 // { evens: [], odds: [] }
console.log(groupByParity([2, 4, 6]));          // { evens: [2,4,6], odds: [] }
