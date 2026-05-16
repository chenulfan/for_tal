/**
 * SOLUTION: Is palindrome?
 *
 * Approach: normalize the string (lowercase, remove spaces), then compare
 * to its reverse. We'll see a faster two-pointer version on Day 4.
 *
 * Time:  O(n)
 * Space: O(n) — for the cleaned string
 */

function isPalindrome(s) {
  const cleaned = s.toLowerCase().replace(/\s/g, "");
  const reversed = cleaned.split("").reverse().join("");
  return cleaned === reversed;
}

// Two-pointer version (more efficient, no extra string built):
function isPalindromeTwoPointer(s) {
  const cleaned = s.toLowerCase().replace(/\s/g, "");
  let left = 0;
  let right = cleaned.length - 1;
  while (left < right) {
    if (cleaned[left] !== cleaned[right]) return false;
    left++;
    right--;
  }
  return true;
}

console.log(isPalindrome("racecar"));    // true
console.log(isPalindrome("Race car"));   // true
console.log(isPalindrome("hello"));      // false
console.log(isPalindrome("A"));          // true
console.log(isPalindromeTwoPointer("Race car"));  // true
