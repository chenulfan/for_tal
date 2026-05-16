/**
 * LeetCode #125: Valid Palindrome
 * https://leetcode.com/problems/valid-palindrome/
 *
 * A phrase is a palindrome if, after converting all uppercase letters
 * to lowercase and REMOVING all non-alphanumeric characters, it reads
 * the same forward and backward.
 *
 * Examples:
 *   isPalindrome("A man, a plan, a canal: Panama") → true
 *   isPalindrome("race a car")                     → false
 *   isPalindrome(" ")                              → true (empty after cleaning)
 *
 * Goal: O(n) time, O(1) extra space. Use two pointers.
 *
 * Helpful: a character is alphanumeric if it matches /[a-z0-9]/i
 * Or check: (ch >= 'a' && ch <= 'z') || (ch >= '0' && ch <= '9')
 */

function isPalindrome(s) {
  // YOUR CODE HERE
}

console.log(isPalindrome("A man, a plan, a canal: Panama"));  // true
console.log(isPalindrome("race a car"));                       // false
console.log(isPalindrome(" "));                                // true
console.log(isPalindrome("0P"));                               // false
