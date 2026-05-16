/**
 * SOLUTION: Search 2D Matrix
 *
 * Treat the matrix as a flat sorted array of length rows*cols.
 * Convert a flat index back to (row, col) on the fly.
 *
 * Time:  O(log(m*n))
 * Space: O(1)
 */

function searchMatrix(matrix, target) {
  const rows = matrix.length;
  const cols = matrix[0]?.length ?? 0;
  if (rows === 0 || cols === 0) return false;

  let left = 0;
  let right = rows * cols - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    const row = Math.floor(mid / cols);
    const col = mid % cols;
    const val = matrix[row][col];

    if (val === target) return true;
    if (val < target) left = mid + 1;
    else              right = mid - 1;
  }

  return false;
}

const m = [
  [1,  3,  5,  7],
  [10, 11, 16, 20],
  [23, 30, 34, 60]
];

console.log(searchMatrix(m, 3));    // true
console.log(searchMatrix(m, 13));   // false
console.log(searchMatrix(m, 60));   // true
console.log(searchMatrix(m, 1));    // true
console.log(searchMatrix([[]], 1)); // false
