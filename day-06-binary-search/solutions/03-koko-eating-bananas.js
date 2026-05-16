/**
 * SOLUTION: Koko Eating Bananas
 *
 * Binary search the ANSWER (k) instead of an array.
 *
 * k can be anywhere from 1 to max(piles). For each candidate k, compute
 * how many hours Koko needs:
 *
 *   hours(k) = sum over piles of ceil(pile / k)
 *
 * This function is MONOTONICALLY DECREASING in k (bigger k = fewer hours),
 * so we can binary search for the smallest k where hours(k) <= h.
 *
 * Time:  O(n · log(max(piles)))
 * Space: O(1)
 */

function hoursNeeded(piles, k) {
  let hours = 0;
  for (const pile of piles) {
    hours += Math.ceil(pile / k);
  }
  return hours;
}

function minEatingSpeed(piles, h) {
  let left = 1;
  let right = Math.max(...piles);

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    if (hoursNeeded(piles, mid) <= h) {
      right = mid;             // mid works — try smaller
    } else {
      left = mid + 1;          // too slow — must go faster
    }
  }

  return left;
}

console.log(minEatingSpeed([3, 6, 7, 11], 8));         // 4
console.log(minEatingSpeed([30, 11, 23, 4, 20], 5));   // 30
console.log(minEatingSpeed([30, 11, 23, 4, 20], 6));   // 23
