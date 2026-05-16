/**
 * SOLUTION: Maximum Average Subarray I
 *
 * Fixed window of size k. Compute the first window's sum, then for each
 * slide just add the new element and subtract the one leaving.
 *
 * Time:  O(n)
 * Space: O(1)
 */

function findMaxAverage(nums, k) {
  let windowSum = 0;
  for (let i = 0; i < k; i++) {
    windowSum += nums[i];
  }

  let bestSum = windowSum;
  for (let i = k; i < nums.length; i++) {
    windowSum += nums[i] - nums[i - k];
    if (windowSum > bestSum) bestSum = windowSum;
  }

  return bestSum / k;
}

console.log(findMaxAverage([1, 12, -5, -6, 50, 3], 4));   // 12.75
console.log(findMaxAverage([5], 1));                       // 5
console.log(findMaxAverage([0, 4, 0, 3, 2], 1));           // 4
