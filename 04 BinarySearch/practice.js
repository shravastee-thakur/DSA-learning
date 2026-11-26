var searchMatrix = function (matrix, target) {
  let rows = matrix.length;
  let cols = matrix[0].length;

  let left = 0;
  let right = rows * cols - 1;

  while ((left, right)) {
    let mid = Math.floor((left + right) / 2);
    let row = Math.floor(mid / cols);
    let col = mid % cols;

    let midValue = matrix[row][col];

    if (midValue === target) {
      return true;
    } else if (midValue < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return false;
};

let matrix = [
  [1,   3,  5,  7],
  [10, 11, 16, 20],
  [23, 30, 34, 60]
];

console.log("Test 1:", searchMatrix(matrix, 3)); 
// Expected: true (The exact example we traced)
