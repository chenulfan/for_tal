/**
 * SOLUTION: Minimum Add to Make Parentheses Valid
 *
 * Walk through, tracking:
 *   - `open`  = how many '(' have NOT yet been matched
 *   - `close` = how many ')' had no '(' before them (we'll need to add an open)
 *
 * For each char:
 *   '(' → open++
 *   ')' → if open > 0, match it (open--), else close++
 *
 * At the end, open is the number of '(' still unmatched (need a closing each),
 * and close is the number of ')' with no opener (need an opening each).
 *
 * Answer = open + close.
 *
 * Time:  O(n)
 * Space: O(1)
 *
 * NOTE: this is O(1) space, unlike a stack-based solution which would be O(n).
 * In an interview, mention you considered the stack approach but realized
 * you only need the COUNT, not the actual unmatched chars.
 */

function minAddToMakeValid(s) {
  let open = 0;
  let close = 0;

  for (const ch of s) {
    if (ch === "(") {
      open++;
    } else {
      if (open > 0) open--;
      else close++;
    }
  }

  return open + close;
}

console.log(minAddToMakeValid("())"));     // 1
console.log(minAddToMakeValid("((("));     // 3
console.log(minAddToMakeValid("()"));      // 0
console.log(minAddToMakeValid("()))(("));  // 4
console.log(minAddToMakeValid(""));         // 0
