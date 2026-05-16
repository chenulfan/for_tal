/**
 * LeetCode #242: Valid Anagram
 * https://leetcode.com/problems/valid-anagram/
 *
 * Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`.
 * An anagram = same letters with same counts, rearranged.
 *
 * Examples:
 *   isAnagram("anagram", "nagaram")  → true
 *   isAnagram("rat", "car")          → false
 *   isAnagram("a", "ab")             → false
 *
 * Goal: O(n) time. Use a Map (char → count).
 */

function isAnagram(s, t) {
  // YOUR CODE HERE
}

console.log(isAnagram("anagram", "nagaram"));  // true
console.log(isAnagram("rat", "car"));          // false
console.log(isAnagram("a", "ab"));             // false
console.log(isAnagram("", ""));                // true
