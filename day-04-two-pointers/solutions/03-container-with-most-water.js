/**
 * SOLUTION: Container With Most Water
 *
 * Two pointers at both ends. The water height is limited by the SHORTER side.
 *
 * Why move the shorter side?
 *   If we kept the shorter side and moved the taller side inward, the
 *   width decreases AND the height can't grow (it's still bounded by the
 *   short side). So the area can only get worse. Therefore moving the
 *   shorter side is the only chance to find a bigger area.
 *
 * Time:  O(n)
 * Space: O(1)
 */

function maxArea(height) {
  let left = 0;
  let right = height.length - 1;
  let best = 0;

  while (left < right) {
    const h = Math.min(height[left], height[right]);
    const w = right - left;
    const area = h * w;
    if (area > best) best = area;

    if (height[left] < height[right]) left++;
    else right--;
  }

  return best;
}

console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]));   // 49
console.log(maxArea([1, 1]));                         // 1
console.log(maxArea([4, 3, 2, 1, 4]));                // 16
console.log(maxArea([1, 2, 1]));                      // 2
