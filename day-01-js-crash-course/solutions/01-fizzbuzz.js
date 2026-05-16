/**
 * SOLUTION: FizzBuzz
 *
 * Key idea: check multiples of 15 FIRST, then 3, then 5.
 * If you check 3 first, you'd never reach the "FizzBuzz" branch.
 */

function fizzBuzz(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) {
      console.log("FizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
}

// Alternative "string-building" version — uses the fact that
// "" is falsy, so we know if neither divisor hit:
function fizzBuzzAlt(n) {
  for (let i = 1; i <= n; i++) {
    let out = "";
    if (i % 3 === 0) out += "Fizz";
    if (i % 5 === 0) out += "Buzz";
    console.log(out || i);
  }
}

fizzBuzz(15);
console.log("---");
fizzBuzzAlt(15);
