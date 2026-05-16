/**
 * SOLUTION: Max in array
 *
 * Approach: track the running max. Start it with the first element
 * (NOT 0 or -Infinity hardcoded — handles negatives correctly).
 *
 * Time:  O(n)
 * Space: O(1)
 */

function maxInArray(nums) {
  if (nums.length === 0) return undefined;

  let max = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > max) {
      max = nums[i];
    }
  }
  return max;
}

// Using reduce (more "functional" — good to know):
function maxInArrayReduce(nums) {
  if (nums.length === 0) return undefined;
  return nums.reduce((max, n) => (n > max ? n : max), nums[0]);
}

console.log(maxInArray([1, 5, 3, 9, 2]));   // 9
console.log(maxInArray([-1, -5, -3]));      // -1
console.log(maxInArray([42]));              // 42
console.log(maxInArray([]));                // undefined
