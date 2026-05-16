/**
 * SOLUTION: Binary Search
 *
 * The standard template. left and right are BOTH inclusive bounds.
 *
 * Time:  O(log n)
 * Space: O(1)
 */

function search(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else                    right = mid - 1;
  }

  return -1;
}

console.log(search([-1, 0, 3, 5, 9, 12], 9));  // 4
console.log(search([-1, 0, 3, 5, 9, 12], 2));  // -1
console.log(search([5], 5));                    // 0
console.log(search([], 1));                     // -1
