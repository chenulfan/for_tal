/**
 * LeetCode #167: Two Sum II - Input Array Is Sorted
 * https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/
 *
 * Given a 1-indexed array of integers `numbers` that is already sorted
 * in non-decreasing order, find two numbers such that they add up to
 * `target`. Return their 1-INDEXED positions.
 *
 * You may not use the same element twice. There is exactly one solution.
 *
 * Examples:
 *   twoSum([2,7,11,15], 9)   → [1, 2]
 *   twoSum([2,3,4], 6)       → [1, 3]
 *   twoSum([-1,0], -1)       → [1, 2]
 *
 * Goal: O(n) time, O(1) space.
 * KEY: the array is SORTED — use two-pointer convergence, not a hash map.
 * (Using a Map would also be O(n) but wastes the sorted property.)
 */

function twoSum(numbers, target) {
  // YOUR CODE HERE
}

console.log(twoSum([2, 7, 11, 15], 9));   // [1, 2]
console.log(twoSum([2, 3, 4], 6));        // [1, 3]
console.log(twoSum([-1, 0], -1));         // [1, 2]
