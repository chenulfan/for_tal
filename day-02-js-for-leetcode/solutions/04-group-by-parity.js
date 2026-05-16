/**
 * SOLUTION: Group by parity
 *
 * Two filter passes — clean and readable. (We could do one pass with reduce
 * for a tiny perf win, but readability beats it here.)
 */

function groupByParity(nums) {
  return {
    evens: nums.filter(n => n % 2 === 0),
    odds: nums.filter(n => n % 2 !== 0),
  };
}

console.log(groupByParity([1, 2, 3, 4, 5]));   // { evens: [2,4], odds: [1,3,5] }
console.log(groupByParity([]));                 // { evens: [], odds: [] }
console.log(groupByParity([2, 4, 6]));          // { evens: [2,4,6], odds: [] }
