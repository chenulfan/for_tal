/**
 * EXERCISE 3: Count frequency
 *
 * Return a Map of each element's count in the array.
 *
 * Examples:
 *   countFrequency(["a","b","a","c","b","a"])
 *     → Map { "a" => 3, "b" => 2, "c" => 1 }
 *
 *   countFrequency([1, 1, 2])
 *     → Map { 1 => 2, 2 => 1 }
 *
 * Hint: use `map.get(x) || 0` to default missing keys to zero.
 */

function countFrequency(arr) {
  // YOUR CODE HERE — use Map
}

console.log(countFrequency(["a","b","a","c","b","a"]));  // {a:3, b:2, c:1}
console.log(countFrequency([1, 1, 2]));                  // {1:2, 2:1}
console.log(countFrequency([]));                          // empty Map
