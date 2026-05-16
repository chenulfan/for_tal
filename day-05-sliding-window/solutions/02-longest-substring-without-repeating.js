/**
 * SOLUTION: Longest Substring Without Repeating Characters
 *
 * Variable sliding window using a Set.
 *
 * For each `right`:
 *   - While s[right] is already in the window → shrink from left.
 *   - Add s[right] to the Set.
 *   - Update best = max(best, right - left + 1).
 *
 * Each character is added and removed at most once → O(n).
 *
 * Time:  O(n)
 * Space: O(min(n, alphabet))
 */

function lengthOfLongestSubstring(s) {
  const window = new Set();
  let left = 0;
  let best = 0;

  for (let right = 0; right < s.length; right++) {
    while (window.has(s[right])) {
      window.delete(s[left]);
      left++;
    }
    window.add(s[right]);
    const len = right - left + 1;
    if (len > best) best = len;
  }

  return best;
}

console.log(lengthOfLongestSubstring("abcabcbb"));   // 3
console.log(lengthOfLongestSubstring("bbbbb"));      // 1
console.log(lengthOfLongestSubstring("pwwkew"));     // 3
console.log(lengthOfLongestSubstring(""));            // 0
console.log(lengthOfLongestSubstring("dvdf"));        // 3
