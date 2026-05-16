# Day 6 — LeetCode: Binary Search

🎯 The "halve the search space every step" pattern. **O(log n)** is the goal.

**Time:** ~3 hours.

---

## The pattern

> **When the input is SORTED (or the answer space is monotonic), you can find what you want in O(log n) by halving the range every iteration.**

The basic template:

```js
function binarySearch(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else                    right = mid - 1;
  }
  return -1;
}
```

Memorize this. It's the foundation of every binary search problem.

---

## Three things to get right

1. **Inclusive vs exclusive bounds** — pick a style and stick with it. The template above uses `[left, right]` both inclusive, hence `left <= right` and `mid + 1` / `mid - 1`.
2. **Avoid overflow** — in JS we don't really worry, but a safer mid is `left + Math.floor((right - left) / 2)`.
3. **Make sure you make progress** — if you don't move `left` or `right`, you have an infinite loop.

---

## When to use

- Array is sorted (or partially sorted).
- You're looking for an exact value, the first/last position, or a boundary.
- The **answer space** itself is monotonic: "what's the smallest k such that f(k) is true?" → binary search the value of k.

---

## Today's problems

| # | Problem | Difficulty | Pattern |
|---|---|---|---|
| 1 | Binary Search | Easy | Plain binary search |
| 2 | Search a 2D Matrix | Medium | Binary search on flattened matrix |
| 3 | Koko Eating Bananas | Medium | Binary search on ANSWER SPACE |

---

## Hints

<details>
<summary>Binary Search hint</summary>

Use the template above. Make sure `left <= right` (NOT `<`).
</details>

<details>
<summary>Search a 2D Matrix hint</summary>

The matrix has two properties:
  - Each row is sorted left to right.
  - The first element of each row > last element of the previous row.

So flattened it's just one sorted array of length m*n.
Pick a mid index (0..m*n-1), convert to (row, col) with:
  row = floor(mid / cols),  col = mid % cols.

Then it's plain binary search.
</details>

<details>
<summary>Koko Eating Bananas hint</summary>

Koko has h hours to eat all bananas in piles[]. Each hour she eats up to k
bananas from one pile (smaller piles take less). Find the SMALLEST k that
lets her finish in time.

Insight: bigger k → fewer hours needed (monotonic).
Binary search on k between 1 and max(piles):
  - For a candidate k, compute total hours = sum of ceil(pile/k).
  - If hours <= h → k might be too generous, try smaller (right = mid-1).
  - Else → k is too small, try larger (left = mid+1).
  - Answer = the smallest k that worked = `left` at the end.
</details>

---

## Complexity recap

| Problem | Time | Space |
|---|---|---|
| Binary Search | O(log n) | O(1) |
| Search 2D Matrix | O(log(m*n)) | O(1) |
| Koko Eating Bananas | O(n · log(max(piles))) | O(1) |
