/**
 * LeetCode #643: Maximum Average Subarray I
 * https://leetcode.com/problems/maximum-average-subarray-i/
 *
 * Given an integer array `nums` and an integer `k`, find the contiguous
 * subarray of LENGTH k that has the maximum average value. Return that
 * average.
 *
 * Examples:
 *   findMaxAverage([1,12,-5,-6,50,3], 4) → 12.75
 *     (subarray [12,-5,-6,50] has avg = 51/4 = 12.75)
 *
 *   findMaxAverage([5], 1) → 5.0
 *
 * Goal: O(n) time. FIXED-size sliding window.
 */

function findMaxAverage(nums, k) {
  // YOUR CODE HERE
}

console.log(findMaxAverage([1, 12, -5, -6, 50, 3], 4));   // 12.75
console.log(findMaxAverage([5], 1));                       // 5
console.log(findMaxAverage([0, 4, 0, 3, 2], 1));           // 4
