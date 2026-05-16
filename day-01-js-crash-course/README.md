# Day 1 — JavaScript Crash Course

Since you know **C, C#, and Python**, this day is just about mapping concepts you already know to JS syntax + the few things JS does *differently*.

**Time:** ~2 hours.

---

## 1. Variables — `let`, `const`, (`var`)

```js
let age = 25;          // can be reassigned
const name = "Tal";    // cannot be reassigned (like C# `const` or Python convention)
var oldStyle = 1;      // DON'T USE. Old, has weird scoping. Always use let/const.
```

**Rule:** use `const` by default. Switch to `let` only if you need to reassign.

---

## 2. Types

JavaScript has these **primitive** types:
- `number` (no separate int/float — everything is a 64-bit float)
- `string`
- `boolean`
- `undefined` (variable declared but no value)
- `null` (intentional "nothing")
- `bigint`, `symbol` (rare, ignore for now)

And **objects**:
- `object` (like Python dict)
- `array` (technically an object — like Python list)
- `function` (yes, functions are objects)

```js
console.log(typeof 42);          // "number"
console.log(typeof "hi");        // "string"
console.log(typeof true);        // "boolean"
console.log(typeof undefined);   // "undefined"
console.log(typeof null);        // "object"  ← famous JS bug, just remember it
console.log(typeof []);          // "object"
console.log(typeof {});          // "object"
```

---

## 3. `===` vs `==` — **VERY IMPORTANT**

```js
"5" == 5    // true  ← BAD: loose equality, does type conversion
"5" === 5   // false ← GOOD: strict equality, checks type too
```

> **Rule:** ALWAYS use `===` and `!==`. Forget `==` exists.

In an interview, using `==` is a small red flag. Always strict.

---

## 4. Functions

Three ways to declare a function. They behave slightly differently:

```js
function add(a, b) {
  return a + b;
}

const add = function(a, b) {
  return a + b;
};

const add = (a, b) => a + b;
const square = x => x * x;
const log = () => console.log("hi");
```

**Arrow functions** (`=>`) are the modern style. Use them everywhere except when you need `this` (rare in LeetCode).

---

## 5. Scope — `let`/`const` are block-scoped

```js
if (true) {
  let x = 10;
}
console.log(x); // ReferenceError — x doesn't exist here (good!)
```

Same as C#/Java. Different from old JS `var`, which was function-scoped.

---

## 6. Strings

```js
const first = "Tal";
const last = "Cohen";

const full = first + " " + last;          // concatenation
const better = `${first} ${last}`;        // template literal (like Python f-string)

full.length            // 9
full.toUpperCase()     // "TAL COHEN"
full.includes("Cohen") // true
full.split(" ")        // ["Tal", "Cohen"]
full[0]                // "T"  ← bracket access works
```

**Strings are immutable.** `full[0] = "X"` does nothing.

---

## 7. Arrays (lists in Python)

```js
const nums = [1, 2, 3, 4, 5];

nums.length             // 5
nums[0]                 // 1
nums.push(6)            // adds to end → [1,2,3,4,5,6]
nums.pop()              // removes from end → 6
nums.unshift(0)         // adds to start
nums.shift()            // removes from start
nums.includes(3)        // true
nums.indexOf(3)         // 2
```

Iterate:
```js
for (let i = 0; i < nums.length; i++) { console.log(nums[i]); }
for (const n of nums) { console.log(n); }           // like Python for-in
nums.forEach(n => console.log(n));                  // functional style
```

Tomorrow (Day 2) we'll go deep on `.map`, `.filter`, `.reduce`.

---

## 8. Objects (dict in Python)

```js
const person = {
  name: "Tal",
  age: 22,
  isStudent: true
};

person.name             // "Tal"
person["name"]          // "Tal"
person.email = "tal@example.com";   // add a property
delete person.isStudent;             // remove a property

Object.keys(person)     // ["name", "age", "email"]
Object.values(person)   // ["Tal", 22, "tal@example.com"]
Object.entries(person)  // [["name","Tal"], ["age",22], ...]

"name" in person        // true
```

---

## 9. Truthy / falsy

Falsy values in JS (memorize these — interview classic):
```
false, 0, "", null, undefined, NaN
```

Everything else is truthy — including `[]` and `{}` (different from Python!).

```js
if ([]) console.log("yes");   // prints "yes" — empty array is truthy in JS!
if ({}) console.log("yes");   // prints "yes" — empty object is truthy in JS!
```

---

## 10. `if` / `else`, ternary, `&&`/`||`

```js
if (age >= 18) {
  console.log("adult");
} else if (age >= 13) {
  console.log("teen");
} else {
  console.log("kid");
}

const msg = age >= 18 ? "adult" : "minor";          // ternary

const fallback = userInput || "default";             // if userInput is falsy, use "default"
const safe = user?.profile?.name ?? "unknown";       // optional chaining + nullish coalescing
```

---

## Exercises

Open the `exercises/` folder. Solve in order. Solutions are in `solutions/`.

1. `01-fizzbuzz.js` — the classic
2. `02-reverse-string.js`
3. `03-count-vowels.js`
4. `04-is-palindrome.js`
5. `05-max-in-array.js`

Goal: get comfortable typing JS. Don't overthink — these are warmups.

---

## Cheat sheet vs your existing languages

| Concept | C/C# | Python | JavaScript |
|---|---|---|---|
| Declare variable | `int x = 5;` | `x = 5` | `let x = 5;` |
| Constant | `const int x = 5;` | (convention) | `const x = 5;` |
| String format | `$"{name}"` (C#) | `f"{name}"` | `` `${name}` `` |
| Array | `int[] a = {1,2,3};` | `a = [1,2,3]` | `const a = [1,2,3];` |
| Length | `a.Length` / `len(a)` | `len(a)` | `a.length` |
| Dict / Map | `Dictionary<K,V>` | `{}` | `{}` or `new Map()` |
| Null | `null` | `None` | `null` |
| Print | `Console.WriteLine` / `printf` | `print()` | `console.log()` |
| Equality | `==` | `==` | **`===`** (always!) |
| Self/this | `this` | `self` | `this` (tricky — Day 2) |
