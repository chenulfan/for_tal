/**
 * SOLUTION: Best Time to Buy and Sell Stock
 *
 * Intuition: on each day, the BEST possible sale price for any previous buy
 * is today's price. So we only need to track the cheapest price seen SO FAR,
 * and at every day compute (today - minSoFar).
 *
 * Time:  O(n)
 * Space: O(1)
 */

function maxProfit(prices) {
  let minSoFar = Infinity;
  let bestProfit = 0;

  for (const price of prices) {
    if (price < minSoFar) {
      minSoFar = price;
    } else if (price - minSoFar > bestProfit) {
      bestProfit = price - minSoFar;
    }
  }

  return bestProfit;
}

console.log(maxProfit([7, 1, 5, 3, 6, 4]));   // 5
console.log(maxProfit([7, 6, 4, 3, 1]));      // 0
console.log(maxProfit([1, 2]));               // 1
console.log(maxProfit([1]));                  // 0
