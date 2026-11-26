/*========== Easy ==========

1) Binary Search (704)
2) Search Insert Position (35)
3) Find Smallest Letter Greater Than Target (744)
4) First Bad Version (278)
5) Guess Number Higher or Lower (374)
6) Valid Perfect Square (367)
7) Sqrt(x) (69)
8) Arranging Coins (441)
9) Kth Missing Positive Number (1539)
10) Missing Number (268)
11) Intersection II (350)
12) Fair Candy Swap (888)
13) Distance Value Between Two Arrays (1385)
14) Longest Subsequence With Limited Sum (1498)
15) Check If N and Its Double Exist (1346)
*/

/*===========Medium==========

1	(34)	Find First and Last Position of Element in Sorted Array
2	(33)	Search in Rotated Sorted Array
3	(153)	Find Minimum in Rotated Sorted Array
4	(74)	Search a 2D Matrix
5	(875)	Koko Eating Bananas
6	(1011)	Capacity To Ship Packages Within D Days
7	(1482)	Minimum Number of Days to Make m Bouquets
8	(1283)	Find the Smallest Divisor Given a Threshold
9	(540)	Single Element in a Sorted Array
10	(162)	Find Peak Element
11	(658)	Find K Closest Elements
12	(981)	Time Based Key-Value Store

*/

// 1) Classic binary search
// input : [-1, 0, 3, 5, 9, 12]
// Output: 4

// target = 9

// Time Complexity: O(log n)
// Space Complexity: O(1)

function search(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

// Example
console.log(search([-1, 0, 3, 5, 9, 12], 9));

// 2. Search Insert Position
// Find the index where a target should be inserted to maintain sorted order.

// input: [1, 3, 5, 6]
// // Output: 1

// Time Complexity: O(log n)
// Space Complexity: O(1)

// target = 2

function searchInsert(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return left;
}

// Example
console.log(searchInsert([1, 3, 5, 6], 2));

// 3. Find Smallest Letter Greater Than Target (744)
// input: ["c", "f", "j"]
// output: "c"

// target = "a"

function nextGreatestLetter(letters, target) {
  let left = 0;
  let rigth = letters.length - 1;

  while (left <= rigth) {
    let mid = Math.floor((left + rigth) / 2);
    if (letters[mid] <= target) {
      left = mid + 1;
    } else {
      rigth = mid - 1;
    }
  }
  return letters[left % letters.length];
}

console.log(nextGreatestLetter(["c", "f", "j"], "a"));

// 4. First Bad Version (278)

function solution(isBadVersion) {
  return function (n) {
    let left = 1;
    let right = n;

    while (left < right) {
      let mid = Math.floor(left + (right - left) / 2);
      if (isBadVersion(mid)) right = mid;
      else left = mid + 1;
    }
    return left;
  };
}

// Example (Mock API)
const isBadVersion = (v) => v >= 4;
console.log(solution(isBadVersion)(5)); // Output: 4

// 5. Guess Number Higher or Lower (374)

function guessNumber(n) {
  let left = 1;
  let right = n;

  while (left <= right) {
    let mid = Math.floor(left + (right - left) / 2);
    let res = guess(mid);

    if (res === 0) return mid;
    if (res === -1) right = mid - 1;
    else left = mid + 1;
  }
  return -1;
}

// Example (Mock API where picked number is 6)
const guess = (num) => (num === 6 ? 0 : num > 6 ? -1 : 1);
console.log(guessNumber(10)); // Output: 6

// 6. Valid Perfect Square (367)

// Time Complexity: O(log n)
// Space Complexity: O(1)

function isPerfectSquare(num) {
  if (num < 2) return true;
  let left = 2;
  let right = Math.floor(num / 2);

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    let sqaure = mid * mid;
    if (sqaure === num) return true;
    if (sqaure < num) left = mid + 1;
    else right = mid - 1;
  }

  return false;
}

console.log(isPerfectSquare(16)); // Output: true

// 7. Sqrt(x) (69)
// Compute and return the square root of x rounded down to the nearest integer.

function mySqrt(x) {
  if (x < 2) return x;

  let left = 2;
  let right = Math.floor(x / 2);

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    let square = mid * mid;
    if (square === x) return mid;
    if (square < x) left = mid + 1;
    else right = mid - 1;
  }
  return right;
}

console.log(mySqrt(8)); // Output: 2

// 8. Arranging Coins (441)

function arrangeCoins(n) {
  let left = 1;
  let right = n;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    let coinsNeeded = (mid * (mid + 1)) / 2;

    if (coinsNeeded === n) return mid;
    if (coinsNeeded < n) left = mid + 1;
    else right = mid - 1;
  }
  return right;
}

// Example
console.log(arrangeCoins(5)); // Output: 2

// 9. Kth Missing Positive Number (1539)

/*
You are given a sorted list of positive numbers (like [2, 3, 4, 7, 11]).
If you start counting from 1, 2, 3, 4, 5, 6, 7, 8, 9, 10..., some numbers are skipped in the array.
The skipped numbers are the missing numbers:
1 (1st missing)
5 (2nd missing)
6 (3rd missing)
8 (4th missing)
9 (5th missing)
For k = 5, the answer is 9.
*/

function findKthPositive(arr, k) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    // Count missing numbers to the left of 'mid'
    let missingCount = arr[mid] - mid - 1; // Actual value - Expected value

    if (missingCount < k) left = mid + 1;
    else right = mid - 1;
  }
  // left represents the number of elements in arr that are less than our target answer
  return left + k;
}

console.log(findKthPositive([2, 3, 4, 7, 11], 5)); // Output: 9

// 10. Missing Number (Binary Search Variation) (268)

// Time Complexity: O(n log n) due to sorting, then O(log n) for search.
// Space Complexity: O(1) or O(n) depending on JS sort implementation.

// If nums[mid] === mid: Everything to the left of mid is in its proper place. The missing number must be farther to the right, so move left = mid + 1.
// If nums[mid] !== mid (meaning nums[mid] > mid): A number was skipped somewhere to the left (or at mid), so move right = mid - 1.

function missingNumber(nums) {
  nums.sort((a, b) => a - b);
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (nums[mid] === mid) left = mid + 1;
    else right = mid - 1;
  }
  return left;
}

console.log(missingNumber([3, 0, 1])); // Output: 2

// 11. Intersection of Two Arrays II

function intersect(nums1, nums2) {
  nums2.sort((a, b) => a - b);
  let result = [];

  for (let num of nums1) {
    let left = 0;
    let right = nums2.length - 1;
    let foundIdx = -1;

    while (left <= right) {
      let mid = Math.floor((left + right) / 2);
      if (nums2[mid] === num) {
        foundIdx = mid;
        right = mid - 1;
      } else if (nums2[mid] < num) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    if (foundIdx !== -1) {
      result.push(num);
      nums2.splice(foundIdx, 1); // Remove to prevent double counting
    }
  }
  return result;
}

console.log(intersect([1, 2, 2, 1], [2, 2])); // Output: [2, 2]

// 12. Fair Candy Swap

function fairCandySwap(aliceSzes, bobSizes) {
  let sumA = aliceSzes.reduce((a, b) => a + b, 0);
  let sumB = bobSizes.reduce((a, b) => a + b, 0);
  let diff = (sumB - sumA) / 2;

  for (let candy of aliceSzes) {
    let target = candy + diff;

    let left = 0;
    let right = bobSizes.length - 1;

    while (left <= right) {
      let mid = Math.floor((left + right) / 2);
      if (bobSizes[mid] === target) return [candy, target];
      if (bobSizes[mid] < target) left = mid + 1;
      else right = mid - 1;
    }
  }

  return [];
}

console.log(fairCandySwap([1, 1], [2, 2])); // Output: [1, 2]

// 13. Check If N and Its Double Exist
// Imagine you have a line of numbered cards on the floor: [10, 2, 5, 3]. You want to find out if there is a Double Buddy Pair where one card is exactly twice as big as another card (like 2 and 4, or 5 and 10).

function checkIfExist(arr) {
  arr.sort((a, b) => a - b);

  for (let i = 0; i < arr.length; i++) {
    let target = 2 * arr[i];
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
      let mid = Math.floor((left + right) / 2);
      if (arr[mid] === target && mid !== i) return true;
      if (arr[mid] < target) left = mid + 1;
      else right = mid - 1;
    }
  }
  return false;
}

console.log(checkIfExist([10, 2, 5, 3])); // Output: true

/*--------------------------------------
-----------------Medium--------------
---------------------------------------*/

// 1.	(34)	Find First and Last Position of Element in Sorted Array
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var searchRange = function (nums, target) {
  // Helper function to run our biased binary search
  const findBound = (isFirst) => {
    let left = 0;
    let right = nums.length - 1;
    let bound = -1; // Default if we never find the target

    while (left <= right) {
      let mid = Math.floor((left + right) / 2);

      if (nums[mid] === target) {
        bound = mid; // We found one! Write it down in our notepad.

        // Here is the magic bias:
        if (isFirst) {
          // If we want the FIRST occurrence, keep searching to the LEFT
          right = mid - 1;
        } else {
          // If we want the LAST occurrence, keep searching to the RIGHT
          left = mid + 1;
        }
      } else if (nums[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    return bound;
  };

  // 1. Run the search biased to the left
  let firstPosition = findBound(true);

  // Quick optimization: If the target isn't in the array at all, don't bother searching again!
  if (firstPosition === -1) {
    return [-1, -1];
  }

  // 2. Run the search biased to the right
  let lastPosition = findBound(false);

  return [firstPosition, lastPosition];
};
console.log("Test 1:", searchRange([5, 7, 7, 8, 8, 10], 8));
// Expected: [3, 4]

// 2.	(33)	Search in Rotated Sorted Array
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function (nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    // Bingo! We found it.
    if (nums[mid] === target) return mid;

    // 1. Is the LEFT half perfectly sorted (unbroken)?
    if (nums[left] <= nums[mid]) {
      // Does our target fit strictly inside this perfect left half?
      if (target >= nums[left] && target < nums[mid]) {
        right = mid - 1; // Yes! Discard the right half.
      } else {
        left = mid + 1; // No! It must be in the broken right half.
      }
    }
    // 2. Otherwise, the RIGHT half MUST be perfectly sorted (unbroken)!
    else {
      // Does our target fit strictly inside this perfect right half?
      if (target > nums[mid] && target <= nums[right]) {
        left = mid + 1; // Yes! Discard the left half.
      } else {
        right = mid - 1; // No! It must be in the broken left half.
      }
    }
  }

  // We searched everywhere, it's not here.
  return -1;
};
console.log("Test 1:", search([4, 5, 6, 7, 0, 1, 2], 0));
// Expected: 4 (The exact example we traced)

// 3	(153)	Find Minimum in Rotated Sorted Array
/**
 * @param {number[]} nums
 * @return {number}
 */
var findMin = function (nums) {
  let left = 0;
  let right = nums.length - 1;

  // We do NOT use left <= right here.
  // We want the loop to break exactly when left and right land on the same number!
  while (left < right) {
    let mid = Math.floor((left + right) / 2);

    if (nums[mid] > nums[right]) {
      // We are on the high side of the cliff. The minimum is to the right.
      left = mid + 1;
    } else {
      // We are on the low side of the cliff.
      // The minimum is either exactly where we are, or to our left.
      // (We cannot do mid - 1, because mid itself might be the minimum!)
      right = mid;
    }
  }

  // When left and right converge, they are pointing exactly at the minimum number.
  return nums[left];
};

console.log("Test 1:", findMin([3, 4, 5, 1, 2]));
// Expected: 1 (Rotated 2 times)

// 4.	(74)	Search a 2D Matrix
// matrix = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target = 3
/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
var searchMatrix = function (matrix, target) {
  if (!matrix.length || !matrix[0].length) return false;

  let rows = matrix.length;
  let cols = matrix[0].length;

  // Treat the matrix as a 1D array.
  // The "last seat" is (total rows * total cols) - 1
  let left = 0;
  let right = rows * cols - 1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    // The Movie Theater Math: Convert the 1D index back to 2D coordinates
    let row = Math.floor(mid / cols);
    let col = mid % cols;

    let midValue = matrix[row][col];

    if (midValue === target) {
      return true; // Found it!
    } else if (midValue < target) {
      left = mid + 1; // It's strictly to the right
    } else {
      right = mid - 1; // It's strictly to the left
    }
  }

  return false; // Not in the theater
};

let matrix = [
  [1, 3, 5, 7],
  [10, 11, 16, 20],
  [23, 30, 34, 60],
];

console.log("Test 1:", searchMatrix(matrix, 3));
// Expected: true

// 5.	(875)	Koko Eating Bananas
// piles = [3, 6, 7, 11], h = 8
/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */
var minEatingSpeed = function (piles, h) {
  // Helper function (The Drone Simulator):
  // How many hours does it take to eat all piles at speed 'k'?
  const getHours = (k) => {
    let totalHours = 0;
    for (let pile of piles) {
      totalHours += Math.ceil(pile / k);
    }
    return totalHours;
  };

  // The lowest possible eating speed is 1 banana/hour
  let left = 1;
  // The highest useful speed is eating the biggest pile in 1 hour
  let right = Math.max(...piles);

  let bestSpeed = right; // Default to the max speed

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    let hoursNeeded = getHours(mid);

    if (hoursNeeded <= h) {
      // We finished on time! This speed is valid.
      bestSpeed = mid; // Save it as our best answer so far

      // But can we eat even slower?
      // Discard the faster right half and check the slower left half.
      right = mid - 1;
    } else {
      // We took too long! We must eat faster.
      // Discard the slower left half and check the faster right half.
      left = mid + 1;
    }
  }

  return bestSpeed;
};

console.log("Test 1:", minEatingSpeed([3, 6, 7, 11], 8));
// Expected: 4

// 6.	(1011)	Capacity To Ship Packages Within D Days
/**
 * @param {number[]} weights
 * @param {number} days
 * @return {number}
 */
var shipWithinDays = function (weights, days) {
  // Helper function (The Cargo Simulator):
  // How many days does it take to ship all boxes with a specific 'capacity'?
  const getDaysNeeded = (capacity) => {
    let daysUsed = 1; // We start by loading the first day's ship
    let currentLoad = 0;

    for (let weight of weights) {
      // If we add this box, will it sink the ship?
      if (currentLoad + weight > capacity) {
        daysUsed++; // Send the ship, wait for tomorrow
        currentLoad = weight; // Start the new ship with this box
      } else {
        currentLoad += weight; // Just add it to today's ship
      }
    }

    return daysUsed;
  };

  // Left bound: The capacity must hold at least the heaviest single box
  let left = Math.max(...weights);

  // Right bound: The capacity to ship absolutely everything on day 1
  let right = weights.reduce((total, w) => total + w, 0);

  let bestCapacity = right;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    let daysNeeded = getDaysNeeded(mid);

    if (daysNeeded <= days) {
      // We finished on time (or early)! This capacity is valid.
      bestCapacity = mid; // Save it as our best answer

      // But we want the CHEAPEST/SMALLEST ship possible, so try smaller:
      right = mid - 1;
    } else {
      // We took too many days! The ship is too small.
      left = mid + 1;
    }
  }

  return bestCapacity;
};
console.log("Test 1:", shipWithinDays([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5));
// Expected: 15

// 7.	(1482)	Minimum Number of Days to Make m Bouquets
/**
 * @param {number[]} bloomDay
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
var minDays = function (bloomDay, m, k) {
  // 1. Edge Case: Not enough flowers in the entire garden
  if (m * k > bloomDay.length) {
    return -1;
  }

  // Helper function (The Garden Walk Simulator):
  // Can we make at least 'm' bouquets by 'targetDay'?
  const canMakeBouquets = (targetDay) => {
    let bouquets = 0;
    let consecutiveFlowers = 0;

    for (let day of bloomDay) {
      if (day <= targetDay) {
        consecutiveFlowers++;
        // Did we collect enough adjacent flowers for a bouquet?
        if (consecutiveFlowers === k) {
          bouquets++;
          consecutiveFlowers = 0; // Reset for the next bouquet
        }
      } else {
        // Streak broken by an unbloomed flower!
        consecutiveFlowers = 0;
      }
    }

    return bouquets >= m;
  };

  // 2. Set the binary search bounds
  let left = Math.min(...bloomDay);
  let right = Math.max(...bloomDay);
  let bestDay = -1;

  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (canMakeBouquets(mid)) {
      bestDay = mid; // This day works! Save it.
      right = mid - 1; // Can we wait fewer days? Search left.
    } else {
      left = mid + 1; // Not enough bouquets. Wait more days (search right).
    }
  }

  return bestDay;
};
console.log("Test 1:", minDays([1, 10, 3, 10, 2], 3, 1));
// Expected: 3 (Flowers at indices 0, 2, 4 bloom by day 3)

// 8. (1283)	Find the Smallest Divisor Given a Threshold
/**
 * @param {number[]} nums
 * @param {number} threshold
 * @return {number}
 */
var smallestDivisor = function (nums, threshold) {
  // Helper function: Calculate the sum of ceiling divisions for a given divisor
  const getSum = (divisor) => {
    let total = 0;
    for (let num of nums) {
      total += Math.ceil(num / divisor);
    }
    return total;
  };

  // 1. Set the binary search bounds
  let left = 1;
  let right = Math.max(...nums);
  let bestDivisor = right;

  // 2. Binary Search on the Answer
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);

    if (getSum(mid) <= threshold) {
      // Valid divisor! Save it and try to find an even smaller one
      bestDivisor = mid;
      right = mid - 1;
    } else {
      // Sum is too big; we need a larger divisor to shrink the sum
      left = mid + 1;
    }
  }

  return bestDivisor;
};
console.log("Test 1:", smallestDivisor([1, 2, 5, 9], 6));
// Expected: 5

// 9.	(540)	Single Element in a Sorted Array
/**
 * @param {number[]} nums
 * @return {number}
 */
var singleNonDuplicate = function (nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    let mid = Math.floor((left + right) / 2);

    if (mid % 2 === 1) {
      mid--;
    }

    if (nums[mid] === nums[mid + 1]) {
      left = mid + 2;
    } else {
      right = mid;
    }
  }

  return nums[left];
};
console.log("Test 1:", singleNonDuplicate([1, 1, 2, 3, 3, 4, 4, 8, 8]));
// Expected: 2 (The exact trace above)

// 10. (162)	Find Peak Element
/**
 * @param {number[]} nums
 * @return {number}
 */
var findPeakElement = function (nums) {
  let left = 0;
  let right = nums.length - 1;

  // Loop until left and right converge on a peak
  while (left < right) {
    let mid = Math.floor((left + right) / 2);

    // Compare our current elevation with the next step to the right
    if (nums[mid] < nums[mid + 1]) {
      // We are going uphill! A peak is guaranteed to the right.
      left = mid + 1;
    } else {
      // We are going downhill! A peak is at 'mid' or to the left.
      // (We keep 'mid' in the search space because it might be the peak itself)
      right = mid;
    }
  }

  // When left === right, we are standing on a peak
  return left;
};
console.log("Test 1:", findPeakElement([1, 2, 3, 1]));
// Expected: 2 (Value 3 is a peak)

// 11. (658)	Find K Closest Elements
/**
 * @param {number[]} arr
 * @param {number} k
 * @param {number} x
 * @return {number[]}
 */
var findClosestElements = function (arr, k, x) {
  // The left edge of our window of size 'k' can only be between 0 and arr.length - k
  let left = 0;
  let right = arr.length - k;

  while (left < right) {
    let mid = Math.floor((left + right) / 2);

    // Compare distance of the left edge (arr[mid]) vs the element just outside the right edge (arr[mid + k])
    if (x - arr[mid] > arr[mid + k] - x) {
      // The right-side candidate is strictly closer to x, so slide the window right
      left = mid + 1;
    } else {
      // The left-side candidate is closer (or tied, and smaller numbers win ties)
      right = mid;
    }
  }

  // Slice out the winning window of size k
  return arr.slice(left, left + k);
};
console.log("Test 1:", findClosestElements([1, 2, 3, 4, 5], 4, 3));
// Expected: [1, 2, 3, 4] (Tie between 1 and 5; smaller value 1 wins)

// 12. (981)	Time Based Key-Value Store
class TimeMap {
  constructor() {
    // Hash Map: key -> array of [timestamp, value] pairs
    this.store = new Map();
  }

  /**
   * @param {string} key
   * @param {string} value
   * @param {number} timestamp
   * @return {void}
   */
  set(key, value, timestamp) {
    if (!this.store.has(key)) {
      this.store.set(key, []);
    }
    // Timestamps are guaranteed to be strictly increasing, so pushing keeps it sorted!
    this.store.get(key).push([timestamp, value]);
  }

  /**
   * @param {string} key
   * @param {number} timestamp
   * @return {string}
   */
  get(key, timestamp) {
    // If the key has never been seen, return empty string
    if (!this.store.has(key)) return "";

    let history = this.store.get(key);
    let left = 0;
    let right = history.length - 1;
    let result = ""; // Default if all recorded timestamps are in the future

    while (left <= right) {
      let mid = Math.floor((left + right) / 2);
      let [midTime, midVal] = history[mid];

      if (midTime <= timestamp) {
        // Valid candidate! Save it, and look right for a more recent valid timestamp
        result = midVal;
        left = mid + 1;
      } else {
        // Too far in the future! Search left
        right = mid - 1;
      }
    }

    return result;
  }
}

const timeMap = new TimeMap();
timeMap.set("foo", "bar", 1);

console.log("Test 1:", timeMap.get("foo", 1));
// Expected: "bar"
