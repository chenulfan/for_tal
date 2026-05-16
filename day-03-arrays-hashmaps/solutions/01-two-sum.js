/**
 * SOLUTION: Two Sum
 *
 * Brute force: two nested loops, check every pair → O(n²). Don't do this.
 *
 * Smart: as we walk through the array, for each number `n` we ask:
 *   "Did I previously see a number equal to (target - n)?"
 * If yes → we have our pair.
 * If no → remember `n` and its index, keep walking.
 *
 * The Map stores value → index, so we can return the right indices.
 *
 * Time:  O(n) — one pass, each map operation is O(1)
 * Space: O(n) — the map can hold up to n entries
 *
 * INTERVIEW TIP: when explaining this, the magic phrase is
 *   "I'll trade space for time using a hash map."
 */

function twoSum(nums, target) {
  const seen = new Map(); // value → index

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }

    seen.set(nums[i], i);
  }

  return []; // should never happen if problem guarantees a solution
}

console.log(twoSum([2, 7, 11, 15], 9));   // [0, 1]
console.log(twoSum([3, 2, 4], 6));        // [1, 2]
console.log(twoSum([3, 3], 6));           // [0, 1]
