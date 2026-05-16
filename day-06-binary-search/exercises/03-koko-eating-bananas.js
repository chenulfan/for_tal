/**
 * LeetCode #875: Koko Eating Bananas
 * https://leetcode.com/problems/koko-eating-bananas/
 *
 * Koko loves bananas. There are n piles, the i-th pile has piles[i] bananas.
 * The guards have gone and will come back in h hours.
 *
 * Each hour, Koko picks one pile and eats k bananas from it. If the pile
 * has less than k, she eats all of them and won't eat any more this hour.
 *
 * Return the MINIMUM integer k such that she can eat ALL the bananas
 * within h hours.
 *
 * Examples:
 *   minEatingSpeed([3,6,7,11], 8)        → 4
 *   minEatingSpeed([30,11,23,4,20], 5)   → 30
 *   minEatingSpeed([30,11,23,4,20], 6)   → 23
 *
 * Goal: O(n · log(max(piles))) using binary search on the ANSWER (k).
 *
 * Key insight: bigger k → fewer hours. Monotonic! So binary search k.
 */

function minEatingSpeed(piles, h) {
  // YOUR CODE HERE
}

console.log(minEatingSpeed([3, 6, 7, 11], 8));         // 4
console.log(minEatingSpeed([30, 11, 23, 4, 20], 5));   // 30
console.log(minEatingSpeed([30, 11, 23, 4, 20], 6));   // 23
