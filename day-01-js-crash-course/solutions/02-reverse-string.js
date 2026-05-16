/**
 * SOLUTION: Reverse a string
 *
 * Approach 1: build a new string by iterating backwards.
 * Time:  O(n)
 * Space: O(n) — we build a new string
 */

function reverseString(s) {
  let result = "";
  for (let i = s.length - 1; i >= 0; i--) {
    result += s[i];
  }
  return result;
}

// One-liner using built-ins (good to know, but the loop is more "interview-y"):
function reverseStringBuiltin(s) {
  return s.split("").reverse().join("");
}

console.log(reverseString("hello"));         // "olleh"
console.log(reverseString("Tal"));           // "laT"
console.log(reverseString(""));              // ""
console.log(reverseStringBuiltin("hello"));  // "olleh"
