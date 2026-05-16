/**
 * MOCK INTERVIEW PROBLEM 2: Minimum Add to Make Parentheses Valid
 * https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/
 *
 * Time limit: aim for 20 minutes.
 *
 * A parentheses string is valid if and only if:
 *   - Every '(' has a matching ')'
 *   - The matchings are in correct order.
 *
 * You may insert a parenthesis at any position. Return the MINIMUM
 * number of insertions needed to make `s` valid.
 *
 * Examples:
 *   minAddToMakeValid("())")    → 1
 *   minAddToMakeValid("(((")    → 3
 *   minAddToMakeValid("()")     → 0
 *   minAddToMakeValid("()))((")  → 4
 *
 * INTERVIEW MODE — talk through it. State complexity.
 *
 * Hints (peek only after 10 minutes):
 *   - Track two counters: `unmatchedOpen` and `unmatchedClose`.
 *   - For each char:
 *       '(': unmatchedOpen++
 *       ')': if unmatchedOpen > 0, unmatchedOpen-- (match it)
 *            else unmatchedClose++ (need an open before it)
 *   - Answer = unmatchedOpen + unmatchedClose.
 */

function minAddToMakeValid(s) {
  // YOUR CODE HERE
}

console.log(minAddToMakeValid("())"));     // 1
console.log(minAddToMakeValid("((("));     // 3
console.log(minAddToMakeValid("()"));      // 0
console.log(minAddToMakeValid("()))(("));  // 4
console.log(minAddToMakeValid(""));         // 0
