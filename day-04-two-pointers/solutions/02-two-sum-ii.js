/**
 * SOLUTION: Two Sum II (Sorted)
 *
 * Because the array is sorted, two pointers from the ends:
 *   - Too small? Move left right (need a bigger number).
 *   - Too big?   Move right left (need a smaller number).
 *
 * Don't forget the problem wants 1-INDEXED positions.
 *
 * Time:  O(n)
 * Space: O(1)
 */

function twoSum(numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];

    if (sum === target) return [left + 1, right + 1];
    if (sum < target) left++;
    else right--;
  }
  return []; // unreachable per problem guarantee
}

console.log(twoSum([2, 7, 11, 15], 9));   // [1, 2]
console.log(twoSum([2, 3, 4], 6));        // [1, 3]
console.log(twoSum([-1, 0], -1));         // [1, 2]
