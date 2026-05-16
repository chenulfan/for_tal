/**
 * SOLUTION: Count vowels
 *
 * Trick: put vowels in a Set for O(1) lookup. Lowercase the input once.
 *
 * Time:  O(n)
 * Space: O(1) — the set has fixed size 5
 */

function countVowels(s) {
  const vowels = new Set(["a", "e", "i", "o", "u"]);
  let count = 0;
  for (const ch of s.toLowerCase()) {
    if (vowels.has(ch)) count++;
  }
  return count;
}

console.log(countVowels("hello"));  // 2
console.log(countVowels("AEIOU"));  // 5
console.log(countVowels("xyz"));    // 0
console.log(countVowels("Tal"));    // 1
