/**
 * LeetCode #11: Container With Most Water
 * https://leetcode.com/problems/container-with-most-water/
 *
 * You are given an integer array `height` of length n. There are n vertical
 * lines drawn such that the two endpoints of the i-th line are (i, 0) and
 * (i, height[i]).
 *
 * Find two lines that, together with the x-axis, form a container that
 * holds the most water. Return the maximum AMOUNT of water it can hold.
 *
 * (You can't tilt the container.)
 *
 * Example:
 *   maxArea([1,8,6,2,5,4,8,3,7]) → 49
 *   (Lines at index 1 (height 8) and index 8 (height 7):
 *    width = 8-1 = 7, height = min(8,7) = 7, area = 7*7 = 49)
 *
 *   maxArea([1,1]) → 1
 *
 * Goal: O(n) time, O(1) space. Two pointers, always move the SHORTER side.
 */

function maxArea(height) {
  // YOUR CODE HERE
}

console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]));   // 49
console.log(maxArea([1, 1]));                         // 1
console.log(maxArea([4, 3, 2, 1, 4]));                // 16
console.log(maxArea([1, 2, 1]));                      // 2
