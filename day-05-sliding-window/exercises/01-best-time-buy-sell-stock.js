/**
 * LeetCode #121: Best Time to Buy and Sell Stock
 * https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
 *
 * You are given an array `prices` where prices[i] is the price of a given
 * stock on the i-th day. You want to maximize profit by choosing a SINGLE
 * day to buy and a DIFFERENT DAY IN THE FUTURE to sell.
 *
 * Return the max profit. If no profit possible, return 0.
 *
 * Examples:
 *   maxProfit([7,1,5,3,6,4]) → 5  (buy at 1, sell at 6)
 *   maxProfit([7,6,4,3,1])   → 0  (prices only decrease)
 *
 * Goal: O(n) time, O(1) space. One pass.
 */

function maxProfit(prices) {
  // YOUR CODE HERE
}

console.log(maxProfit([7, 1, 5, 3, 6, 4]));   // 5
console.log(maxProfit([7, 6, 4, 3, 1]));      // 0
console.log(maxProfit([1, 2]));               // 1
console.log(maxProfit([1]));                  // 0
