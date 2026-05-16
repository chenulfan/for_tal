/**
 * SOLUTION: Valid Anagram
 *
 * If lengths differ → not an anagram, instant return.
 *
 * Approach 1: One Map.
 *   - Increment count for each char in s
 *   - Decrement for each char in t
 *   - If we ever go negative OR end with any nonzero → not an anagram
 *
 * Time:  O(n)
 * Space: O(1) — only 26 lowercase letters at most (or O(k) for unicode)
 */

function isAnagram(s, t) {
  if (s.length !== t.length) return false;

  const counts = new Map();
  for (const ch of s) {
    counts.set(ch, (counts.get(ch) || 0) + 1);
  }
  for (const ch of t) {
    if (!counts.has(ch)) return false;
    counts.set(ch, counts.get(ch) - 1);
    if (counts.get(ch) < 0) return false;
  }
  return true;
}

// Approach 2: sort both, compare.
// Time O(n log n), Space O(n). Simpler but slower.
function isAnagramSort(s, t) {
  if (s.length !== t.length) return false;
  return [...s].sort().join("") === [...t].sort().join("");
}

console.log(isAnagram("anagram", "nagaram"));  // true
console.log(isAnagram("rat", "car"));          // false
console.log(isAnagram("a", "ab"));             // false
console.log(isAnagram("", ""));                // true
