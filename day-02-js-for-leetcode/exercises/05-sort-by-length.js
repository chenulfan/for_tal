/**
 * EXERCISE 5: Sort strings by length
 *
 * Sort an array of strings from SHORTEST to LONGEST.
 * Use `.sort` with a compare function.
 *
 * Example:
 *   sortByLength(["banana", "apple", "kiwi", "fig"])
 *     → ["fig", "kiwi", "apple", "banana"]
 *
 * Reminder: .sort((a, b) => a - b) is ascending for numbers.
 *           For string LENGTH use (a, b) => a.length - b.length.
 */

function sortByLength(strs) {
  // YOUR CODE HERE — use .sort
}

console.log(sortByLength(["banana", "apple", "kiwi", "fig"]));
// ["fig", "kiwi", "apple", "banana"]
console.log(sortByLength([]));     // []
console.log(sortByLength(["hi"])); // ["hi"]
