/**
 * MOCK INTERVIEW PROBLEM 1: Group Anagrams
 * https://leetcode.com/problems/group-anagrams/
 *
 * Time limit: aim for 25 minutes.
 *
 * Given an array of strings `strs`, group the anagrams together.
 * You can return the answer in any order.
 *
 * An anagram is a word formed by rearranging the letters of another.
 *
 * Examples:
 *   groupAnagrams(["eat","tea","tan","ate","nat","bat"])
 *     → [["bat"], ["nat","tan"], ["ate","eat","tea"]]   (any order)
 *
 *   groupAnagrams([""])
 *     → [[""]]
 *
 *   groupAnagrams(["a"])
 *     → [["a"]]
 *
 * INTERVIEW MODE — read the problem carefully, then:
 *   1. Talk through a small example.
 *   2. Propose a brute force.
 *   3. Improve to the optimal solution.
 *   4. State complexity.
 *   5. Code. Test with the examples + edge cases.
 *
 * Hints (try WITHOUT first; only peek after 10 minutes):
 *   - All anagrams share the same SORTED string ("eat","ate","tea" → "aet").
 *   - Use a Map: sortedKey → array of original strings.
 */

function groupAnagrams(strs) {
  // YOUR CODE HERE
}

console.log(groupAnagrams(["eat","tea","tan","ate","nat","bat"]));
// [["eat","tea","ate"], ["tan","nat"], ["bat"]]
console.log(groupAnagrams([""]));   // [[""]]
console.log(groupAnagrams(["a"]));  // [["a"]]
