/**
 * SOLUTION: Sum of array
 *
 * `reduce` signature: arr.reduce((accumulator, current) => ..., initialValue)
 * The initialValue is what `acc` starts as — here we use 0 so an empty array returns 0.
 */

function sumArray(nums) {
  return nums.reduce((sum, n) => sum + n, 0);
}

console.log(sumArray([1, 2, 3, 4]));   // 10
console.log(sumArray([10, -5, 5]));    // 10
console.log(sumArray([]));             // 0
