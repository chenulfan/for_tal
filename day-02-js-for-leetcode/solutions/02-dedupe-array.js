/**
 * SOLUTION: Dedupe
 *
 * Trick: `new Set(arr)` removes duplicates AND preserves insertion order.
 * Then `[...set]` (spread) turns it back into an array.
 */

function dedupe(arr) {
  return [...new Set(arr)];
}

console.log(dedupe([1, 2, 2, 3, 1, 4]));   // [1, 2, 3, 4]
console.log(dedupe(["a","b","a"]));        // ["a","b"]
console.log(dedupe([]));                    // []
