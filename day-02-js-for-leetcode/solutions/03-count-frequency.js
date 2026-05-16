/**
 * SOLUTION: Count frequency
 *
 * Pattern you'll use a LOT in LeetCode (anagrams, top-k frequent, etc.):
 *   freq.set(x, (freq.get(x) || 0) + 1);
 */

function countFrequency(arr) {
  const freq = new Map();
  for (const item of arr) {
    freq.set(item, (freq.get(item) || 0) + 1);
  }
  return freq;
}

console.log(countFrequency(["a","b","a","c","b","a"]));  // Map { a:3, b:2, c:1 }
console.log(countFrequency([1, 1, 2]));                  // Map { 1:2, 2:1 }
console.log(countFrequency([]));                          // Map {}
