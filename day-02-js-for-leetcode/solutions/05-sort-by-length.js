/**
 * SOLUTION: Sort by length
 *
 * Note: `.sort` mutates the input. If you want to be safe and return a new
 * array, copy first with [...strs].
 */

function sortByLength(strs) {
  return [...strs].sort((a, b) => a.length - b.length);
}

console.log(sortByLength(["banana", "apple", "kiwi", "fig"]));
// ["fig", "kiwi", "apple", "banana"]
console.log(sortByLength([]));     // []
console.log(sortByLength(["hi"])); // ["hi"]
