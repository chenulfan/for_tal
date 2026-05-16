/**
 * SOLUTION: Group Anagrams
 *
 * Key insight: two strings are anagrams ⇔ they have the same multiset of
 * characters ⇔ they produce the same string when sorted.
 *
 * So: group by sorted(word).
 *
 * Time:  O(n · k log k) where k is the average string length
 *        (sorting each word dominates)
 * Space: O(n · k) for the map
 *
 * Faster (O(n · k)): use a 26-length character-count tuple as the key —
 * but it's a small optimization, not usually needed in an interview.
 */

function groupAnagrams(strs) {
  const groups = new Map(); // sorted string → array of originals

  for (const s of strs) {
    const key = [...s].sort().join("");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(s);
  }

  return Array.from(groups.values());
}

// Linear-time variant using char-count keys:
function groupAnagramsLinear(strs) {
  const groups = new Map();
  for (const s of strs) {
    const counts = new Array(26).fill(0);
    for (const ch of s) {
      counts[ch.charCodeAt(0) - 97]++;
    }
    const key = counts.join(",");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(s);
  }
  return Array.from(groups.values());
}

console.log(groupAnagrams(["eat","tea","tan","ate","nat","bat"]));
console.log(groupAnagrams([""]));
console.log(groupAnagrams(["a"]));
