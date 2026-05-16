# Day 5 — LeetCode: Sliding Window

🎯 A specialization of two pointers — extremely common for substring / subarray problems.

**Time:** ~3 hours.

---

## The pattern

> **A "window" of consecutive elements that grows (right pointer expands) and shrinks (left pointer contracts) as you walk through the array.**

Used when you want the **best / longest / shortest CONTIGUOUS subarray or substring** that satisfies some condition.

---

## Two flavors

### Fixed-size window
The window has a constant length `k`. You slide it across the array.

```js
let windowSum = 0;
// initialize first window
for (let i = 0; i < k; i++) windowSum += arr[i];

let best = windowSum;
for (let i = k; i < arr.length; i++) {
  windowSum += arr[i] - arr[i - k]; // add new, remove old
  if (windowSum > best) best = windowSum;
}
```

### Variable-size window
Window grows or shrinks based on a condition. This is the harder, more common variant.

```js
let left = 0;
for (let right = 0; right < arr.length; right++) {
  // include arr[right] in the window

  while (/* window is invalid */) {
    // shrink from the left
    // remove arr[left] from the window
    left++;
  }

  // here, the window arr[left..right] is valid — update answer
}
```

---

## When to use it

You're scanning an array/string AND looking for:
- The **longest** subarray/substring with property X
- The **shortest** subarray that satisfies X
- The **maximum sum** of k consecutive elements
- The **count** of substrings that satisfy X

Almost always: **O(n)** time because each pointer moves at most n times.

---

## Today's problems

| # | Problem | Difficulty | Pattern |
|---|---|---|---|
| 1 | Best Time to Buy/Sell Stock | Easy | "window" between min so far and current |
| 2 | Longest Substring Without Repeating Characters | Medium | Variable window + Set |
| 3 | Maximum Average Subarray I | Easy | Fixed window of size k |

---

## Hints

<details>
<summary>Best Time to Buy/Sell Stock hint</summary>

Track `minSoFar` and the best profit. For each day:
- Profit if we sold today = `price - minSoFar`
- Update `bestProfit`
- Update `minSoFar` if today is cheaper.

One pass, O(n).
</details>

<details>
<summary>Longest Substring Without Repeating Characters hint</summary>

Use a Set as the window's contents. Two pointers `left` and `right`:
- Expand `right`: try to add `s[right]` to the Set.
- If already there → shrink from `left` (removing chars from the Set) until the duplicate is gone.
- Update max length each iteration.
</details>

<details>
<summary>Maximum Average Subarray I hint</summary>

Fixed window of size k. Compute the sum of the first k elements, then slide:
on each step add the new element and subtract the one leaving the window.
Track the maximum sum, divide by k at the end.
</details>

---

## Complexity recap

| Problem | Time | Space |
|---|---|---|
| Best Time to Buy/Sell Stock | O(n) | O(1) |
| Longest Substring Without Repeating | O(n) | O(min(n, charset)) |
| Maximum Average Subarray I | O(n) | O(1) |
