# Day 2 — JavaScript Essentials for LeetCode

These are the tools you'll use in **every** LeetCode problem starting tomorrow. Memorize them.

**Time:** ~2 hours.

---

## 1. Array methods (the big 5)

### `.push(x)` / `.pop()` — end of array

```js
const arr = [1, 2, 3];
arr.push(4);      // [1, 2, 3, 4], returns new length
arr.pop();        // returns 4, arr is now [1, 2, 3]
```

### `.shift()` / `.unshift(x)` — start of array

```js
const arr = [1, 2, 3];
arr.unshift(0);   // [0, 1, 2, 3]
arr.shift();      // returns 0, arr is [1, 2, 3]
```
⚠️ `shift`/`unshift` are **O(n)** — they re-index every element. Avoid in tight loops.

### `.slice(start, end)` — non-mutating copy of a range

```js
const arr = [1, 2, 3, 4, 5];
arr.slice(1, 3);   // [2, 3] — end is exclusive
arr.slice(2);      // [3, 4, 5]
arr.slice(-2);     // [4, 5] — last 2
```
**Does not modify** the original. Returns a new array.

### `.splice(start, deleteCount, ...items)` — mutates in place

```js
const arr = [1, 2, 3, 4, 5];
arr.splice(1, 2);             // removes 2 elements at index 1 → arr = [1, 4, 5]
arr.splice(1, 0, "a", "b");   // inserts at index 1 → arr = [1, "a", "b", 4, 5]
```
**Modifies** the original. Returns the removed items.

> Remember: **slice = safe (copy), splice = surgery (mutate).**

### `.indexOf(x)` / `.includes(x)`

```js
[1, 2, 3].indexOf(2);     // 1
[1, 2, 3].indexOf(99);    // -1
[1, 2, 3].includes(2);    // true
```

---

## 2. Functional array methods — `.map`, `.filter`, `.reduce`

These are your best friends for clean, readable LeetCode code.

### `.map(fn)` — transform each element

```js
const nums = [1, 2, 3];
const doubled = nums.map(n => n * 2);   // [2, 4, 6]
```

### `.filter(fn)` — keep elements where fn returns true

```js
const nums = [1, 2, 3, 4, 5];
const evens = nums.filter(n => n % 2 === 0);   // [2, 4]
```

### `.reduce(fn, initial)` — collapse to single value

```js
const nums = [1, 2, 3, 4];
const sum = nums.reduce((acc, n) => acc + n, 0);     // 10
const max = nums.reduce((m, n) => n > m ? n : m);    // 4
```

### `.sort((a, b) => ...)` — IMPORTANT GOTCHA

```js
[10, 2, 1, 20].sort();                  // ["1", "10", "2", "20"]  ← LEXICOGRAPHIC, WRONG!
[10, 2, 1, 20].sort((a, b) => a - b);   // [1, 2, 10, 20] ← ASCENDING (correct)
[10, 2, 1, 20].sort((a, b) => b - a);   // [20, 10, 2, 1] ← DESCENDING
```

> ⚠️ **Always pass a compare function when sorting numbers in JS.** This is a famous bug.

---

## 3. `Map` — your hash map for LeetCode

JS objects (`{}`) can work as a map, but `Map` is better because:
- Any type of key (objects, arrays, numbers — not just strings)
- `.size` property
- Guaranteed insertion order

```js
const map = new Map();
map.set("a", 1);
map.set("b", 2);

map.get("a");       // 1
map.has("a");       // true
map.delete("a");    // true
map.size;           // 1

// Iterate:
for (const [key, value] of map) {
  console.log(key, value);
}

// Build from array of pairs:
const m = new Map([["a", 1], ["b", 2]]);
```

When solving "have I seen this before?" → use `Map` (or `Set`).

---

## 4. `Set` — unique values

```js
const set = new Set();
set.add(1);
set.add(2);
set.add(1);    // duplicate ignored
set.size;      // 2
set.has(1);    // true
set.delete(1); // true

// Dedupe an array in one line:
const unique = [...new Set([1, 2, 2, 3, 3, 3])];   // [1, 2, 3]
```

---

## 5. Spread `...` and destructuring

```js
// Spread — expand into elements
const a = [1, 2, 3];
const b = [0, ...a, 4];          // [0, 1, 2, 3, 4]
const copy = [...a];             // shallow copy

const o = { name: "Tal" };
const p = { ...o, age: 22 };     // { name: "Tal", age: 22 }

// Destructuring — pull values out
const [first, second] = [10, 20];        // first=10, second=20
const { name, age } = { name: "Tal", age: 22 };
const [, , third] = [1, 2, 3];           // skip with commas → third=3

// Swap (no temp variable!)
let x = 1, y = 2;
[x, y] = [y, x];   // x=2, y=1
```

---

## 6. String → Array → String

For many LeetCode problems you'll switch back and forth:

```js
"hello".split("");      // ["h","e","l","l","o"]
"hello".split("");      // ["h","e","l","l","o"]
"a,b,c".split(",");     // ["a","b","c"]
["h","i"].join("");     // "hi"
["a","b","c"].join("-");// "a-b-c"
```

Strings ARE iterable, so this also works:
```js
for (const ch of "hello") { console.log(ch); }
[..."hello"];           // ["h","e","l","l","o"]
```

---

## 7. Character code (for "char → index" tricks)

```js
"a".charCodeAt(0);          // 97
"b".charCodeAt(0);          // 98
String.fromCharCode(97);    // "a"

// Common trick: turn a lowercase letter into an index 0..25
function letterIndex(ch) {
  return ch.charCodeAt(0) - "a".charCodeAt(0);
}
letterIndex("a"); // 0
letterIndex("z"); // 25
```

Used a lot in string problems (e.g., counting letter frequencies).

---

## 8. `for` loops — which one when

```js
// Classic — when you need the INDEX
for (let i = 0; i < nums.length; i++) { /* ... */ }

// for-of — when you just need the VALUE
for (const num of nums) { /* ... */ }

// for-in — for OBJECT KEYS (NOT for arrays, weird behavior)
for (const key in obj) { /* ... */ }

// Map / Set iteration
for (const [k, v] of myMap) { /* ... */ }
for (const item of mySet) { /* ... */ }
```

> Rule of thumb: `for-of` for values, classic `for` when you need `i`, never `for-in` on arrays.

---

## 9. Cheat sheet: complexity of common operations

| Operation | Time |
|---|---|
| `arr[i]` (index access) | O(1) |
| `arr.push` / `arr.pop` | O(1) |
| `arr.shift` / `arr.unshift` | **O(n)** |
| `arr.includes` / `arr.indexOf` | O(n) |
| `set.has` / `set.add` / `set.delete` | O(1) |
| `map.get` / `map.set` / `map.has` | O(1) |
| `arr.sort()` | O(n log n) |
| `arr.slice()` | O(n) |

---

## Exercises

1. `01-sum-of-array.js` — using `reduce`
2. `02-dedupe-array.js` — using `Set`
3. `03-count-frequency.js` — using `Map`
4. `04-group-by-parity.js` — using `filter`
5. `05-sort-by-length.js` — using `sort` with compare

Solutions in `solutions/`.

**Tomorrow → real LeetCode starts. Get fluent with these methods today.**
