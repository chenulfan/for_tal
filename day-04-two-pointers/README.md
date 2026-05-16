# Day 4 — LeetCode: Two Pointers

🎯 The second most common pattern after hash maps.

**Time:** ~3 hours.

---

## The pattern

> **Use two indices (pointers) walking through the array, typically moving toward each other or in the same direction at different speeds.**

This turns many O(n²) problems into O(n).

---

## Two main variants

### Variant A: Opposite ends (converging)

Start with `left = 0` and `right = arr.length - 1`. Move them toward each other.

```js
let left = 0;
let right = arr.length - 1;
while (left < right) {
  // decide to move left++ or right-- (or both)
}
```

**Used for:**
- Palindromes
- Sorted array problems ("find two numbers that sum to target")
- Container with most water

### Variant B: Same direction (slow + fast)

Both start at 0; one moves faster than the other.

```js
let slow = 0;
for (let fast = 0; fast < arr.length; fast++) {
  // sometimes advance slow based on a condition
}
```

**Used for:**
- Remove duplicates in-place
- Move zeros to the end
- Cycle detection (e.g. Floyd's tortoise-and-hare)

---

## Why it works (the key insight)

If the array is **sorted** (or can be sorted), and the problem involves pairs or comparisons, you can almost always replace nested loops with two pointers.

For Two Sum II (sorted input):
- If `arr[left] + arr[right]` is **too small** → move `left` right (increase the sum)
- If too **big** → move `right` left (decrease the sum)
- Each pointer moves at most n times → **O(n)** instead of O(n²).

---

## Today's problems

| # | Problem | Difficulty | Variant |
|---|---|---|---|
| 1 | Valid Palindrome | Easy | Opposite ends |
| 2 | Two Sum II (Input Sorted) | Medium | Opposite ends |
| 3 | Container With Most Water | Medium | Opposite ends + greedy |

---

## Hints

<details>
<summary>Valid Palindrome hint</summary>

Set `left = 0`, `right = s.length - 1`. Loop while `left < right`:
- Skip non-alphanumeric characters on either side
- Compare lowercase versions. If mismatch → return false.
- Move both pointers inward.
</details>

<details>
<summary>Two Sum II hint</summary>

Array is sorted. Use opposite-ends pointers:
- If `nums[left] + nums[right] < target` → left++ (need bigger sum)
- If `> target` → right-- (need smaller sum)
- If `===` → found, return indices.

Note: problem returns 1-indexed positions, not 0-indexed.
</details>

<details>
<summary>Container With Most Water hint</summary>

Two pointers at the ends. Area = `min(height[left], height[right]) * (right - left)`.
Always move the SHORTER side inward. (Moving the taller side can only make the area smaller or equal — the limit is the short side.)
</details>

---

## Complexity recap

| Problem | Time | Space |
|---|---|---|
| Valid Palindrome | O(n) | O(1) |
| Two Sum II | O(n) | O(1) |
| Container With Most Water | O(n) | O(1) |

Notice: all O(1) space! Two pointers is very memory-efficient.
