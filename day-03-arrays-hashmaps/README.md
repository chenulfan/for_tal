# Day 3 — LeetCode: Arrays & Hash Maps

🎯 **First real LeetCode day.** This pattern is THE most common in interviews.

**Time:** ~3 hours.

---

## The pattern

> **Whenever a problem asks "have I seen X before?" or "how many of X are there?" — use a hash map (`Map` or `Set`).**

That's it. That's the whole insight.

A `Map` gives you **O(1)** lookup. Without it, you'd have to scan the array every time → **O(n²)** total.

---

## When to use each

| Need | Use |
|---|---|
| "Have I seen this value?" | `Set` |
| "How many times have I seen this?" | `Map` (value → count) |
| "What index did I see this at?" | `Map` (value → index) |
| "Are these two collections equal in contents?" | Compare two `Map`s |

---

## The classic example: Two Sum

> Given `nums` and `target`, return the indices of the two numbers that add up to `target`.

**Brute force (O(n²)):** check every pair.
**Smart (O(n)):** for each number `x`, check if `target - x` was already seen. Store seen numbers in a Map of value → index.

That single trick — "store what you've seen in a Map" — solves ~30% of all easy LeetCode problems.

---

## Today's problems

| # | Problem | Difficulty | Pattern |
|---|---|---|---|
| 1 | Two Sum | Easy | Map: value → index |
| 2 | Contains Duplicate | Easy | Set |
| 3 | Valid Anagram | Easy | Map: char → count |

After you solve these by hand, talk through them OUT LOUD as if explaining to an interviewer:
1. What's the brute-force solution?
2. Why is it slow?
3. What data structure speeds it up?
4. What's the time/space complexity?

---

## Hints (peek only if stuck for 20+ minutes)

<details>
<summary>Two Sum hint</summary>

For each number `x` at index `i`, you need to find if `target - x` exists somewhere ELSE in the array.
Instead of scanning every time, store every number you've passed in a Map (value → index).
Before storing `x`, check if `target - x` is already in the map.
</details>

<details>
<summary>Contains Duplicate hint</summary>

Loop through the array. For each number, check if it's already in a Set.
If yes → duplicate found, return true.
If no → add it to the Set and continue.
</details>

<details>
<summary>Valid Anagram hint</summary>

Two strings are anagrams if they have the same letters with the same counts.
Build a frequency map of `s`. Then loop through `t` — for each char, decrement.
If a count goes below zero (or you have a leftover at the end) → not an anagram.

Alternative: sort both strings and compare. Simpler but O(n log n).
</details>

---

## Complexity recap

| Problem | Time | Space |
|---|---|---|
| Two Sum | O(n) | O(n) |
| Contains Duplicate | O(n) | O(n) |
| Valid Anagram | O(n) | O(1) — only 26 letters |
