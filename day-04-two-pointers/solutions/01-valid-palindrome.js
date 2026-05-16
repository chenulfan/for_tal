/**
 * SOLUTION: Valid Palindrome
 *
 * Two pointers from the ends, skip non-alphanumeric, compare lowercased.
 *
 * Time:  O(n)
 * Space: O(1) — no extra string built
 */

function isAlphaNumeric(ch) {
  return (ch >= "a" && ch <= "z") ||
         (ch >= "A" && ch <= "Z") ||
         (ch >= "0" && ch <= "9");
}

function isPalindrome(s) {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    while (left < right && !isAlphaNumeric(s[left]))  left++;
    while (left < right && !isAlphaNumeric(s[right])) right--;

    if (s[left].toLowerCase() !== s[right].toLowerCase()) {
      return false;
    }
    left++;
    right--;
  }
  return true;
}

console.log(isPalindrome("A man, a plan, a canal: Panama"));  // true
console.log(isPalindrome("race a car"));                       // false
console.log(isPalindrome(" "));                                // true
console.log(isPalindrome("0P"));                               // false
