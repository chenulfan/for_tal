/**
 * SOLUTION: Contains Duplicate
 *
 * Approach 1: Set. Walk through the array; if we ever see something already
 * in the set → duplicate. Otherwise add and keep going.
 *
 * Time:  O(n)
 * Space: O(n)
 */

function containsDuplicate(nums) {
  const seen = new Set();
  for (const n of nums) {
    if (seen.has(n)) return true;
    seen.add(n);
  }
  return false;
}

// One-liner using the Set-size trick (cute, but doesn't short-circuit):
function containsDuplicateOneLiner(nums) {
  return new Set(nums).size !== nums.length;
}

// Approach 3: sort + adjacent check. O(n log n) time, O(1) extra space
// — useful if interviewer asks "what if we couldn't use extra memory?"
function containsDuplicateSorted(nums) {
  const sorted = [...nums].sort((a, b) => a - b);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1]) return true;
  }
  return false;
}

console.log(containsDuplicate([1, 2, 3, 1]));      // true
console.log(containsDuplicate([1, 2, 3, 4]));      // false
console.log(containsDuplicate([1, 1, 1, 3, 3]));   // true
console.log(containsDuplicate([]));                 // false
