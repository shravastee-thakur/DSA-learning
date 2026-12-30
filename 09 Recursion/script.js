/*
1. Sum of array elements using recursion.
2. Find maximum element.
3. Check whether an element exists.
4. Reverse an array.
5. Check whether an array is a palindrome.
6. Subsequences using Recursion.

--------------------------------------------
                Leetcode
--------------------------------------------

1. Subsets using recursion.
*/

// 1. Sum of array elements using recursion.
/*
arraySum(arr, 0) waits
arraySum(arr, 1) waits
arraySum(arr, 2) waits
arraySum(arr, 3) waits
arraySum(arr, 4) returns 0

arraySum(arr, 3) = 8 + 0  = 8
arraySum(arr, 2) = 6 + 8  = 14
arraySum(arr, 1) = 4 + 14 = 18
arraySum(arr, 0) = 2 + 18 = 20
*/
function Sum(arr, index) {
  if (index === arr.length) {
    return 0;
  }
  return arr[index] + Sum(arr, index + 1);
}
// const arr = [2, 4, 6, 8];
// console.log(Sum(arr, 0)); // 20

// 2. Find maximum element.
function findMax(arr, index) {
  if (index === arr.length - 1) {
    return arr[index];
  }

  const maxOfRest = findMax(arr, index + 1);
  return Math.max(arr[index], maxOfRest);
}
// console.log(findMax([12, 5, 30, 8, 21], 0)); // 30

// 3. Check whether an element exists.
function search(arr, target, index) {
  // Base case
  if (index === arr.length) {
    return false;
  }

  // Found the target
  if (arr[index] === target) {
    return true;
  }

  // Search the remaining array
  return search(arr, target, index + 1);
}
// console.log(search([10, 25, 30, 45, 50], 45, 0)); // true

// 4. Reverse an array.
function reverseArray(arr, left, right) {
  if (left >= right) {
    return arr;
  }

  // Swap
  [arr[left], arr[right]] = [arr[right], arr[left]];

  return reverseArray(arr, left + 1, right - 1);
}
// const arr = [1, 2, 3, 4, 5];
// reverseArray(arr, 0, arr.length - 1);
// console.log(arr); // [5, 4, 3, 2, 1]

// 5. Check whether an array is a palindrome
function isPalindrome(str, left, right) {
  if (left >= right) return true;

  if (str[left] !== str[right]) return false;

  return isPalindrome(str, left + 1, right - 1);
}
console.log(isPalindrome("madam", 0, 4)); // true

// 6. Subsequences using Recursion.
function generateSubsequences(arr, index, current) {
  if (index === arr.length) {
    console.log(current);
    return;
  }

  // Choice 1: Don't pick
  generateSubsequences(arr, index + 1, current);

  // Choice 2: Pick
  generateSubsequences(arr, index + 1, [...current, arr[index]]);
}
generateSubsequences([1, 2], 0, []);

/* --------------------------------------------
                  Leetcode
 --------------------------------------------*/
/*
Recursion and Backtracking: LeetCode Roadmap

Phase 1: Recursion fundamentals
Foundation
#	Problem	Difficulty
1. Fibonacci Number (509)	Easy
2. Climbing Stairs (70)	Easy
3.	Pow(x, n) (50)	Medium
4.	K-th Symbol in Grammar (779)	Medium

Phase 2: Subsets and subsequences
Our current topic
#	Problem	Difficulty
5. Subsets	Medium (78)
6. Subsets II	Medium (90)
7. Non-decreasing Subsequences (491) Medium
8. Sum of All Subset XOR Totals (1863) Easy

Phase 3: Combinations
#	Problem	Difficulty
9.	Combinations (77)	Medium
10.	Combination Sum (39) Medium
11.	Combination Sum II (40) Medium
12.	Combination Sum III (216) Medium

Phase 4: Permutations
#	Problem	Difficulty
13.	Permutations (46)	Medium
14.	Permutations II (47) Medium

Phase 5: String backtracking
#	Problem	Difficulty
15.	Letter Combinations of a Phone Number (17)	Medium
16.	Generate Parentheses (22)	Medium
17.	Palindrome Partitioning (131)	Medium
*/

// 1. Fibonacci Number (509)	Easy
var fibonacci = function (n) {
  if (n === 0) return 0;
  if (n === 1) return 1;

  return fibonacci(n - 1) + fibonacci(n - 2);
};
// console.log(fibonacci(19));

// 2. Climbing Stairs (70)	Easy
/**
 * @param {number} n
 * @return {number}
 */
var climbStairs = function (n, memo = {}) {
  // 1. Base Case: 1 step = 1 way, 2 steps = 2 ways
  if (n <= 2) return n;

  // 2. Check the notepad: Did we already solve this step?
  if (memo[n] !== undefined) {
    return memo[n];
  }

  // 3. Solve it, write it on the notepad, and return it
  memo[n] = climbStairs(n - 1, memo) + climbStairs(n - 2, memo);
  return memo[n];
};
console.log("Test 3 (n = 4):", climbStairs(4));
// Expected: 5

// 3.	Pow(x, n) (50)	Medium
var myPow = function (x, n) {
  const fastPow = (base, power) => {
    if (power === 0) return 1;

    let half = fastPow(base, Math.floor(power / 2));

    if (power % 2 === 0) {
      return half * half;
    } else {
      return half * half * base;
    }
  };
  if (n < 0) {
    x = 1 / x;
    n = -n;
  }

  return fastPow(x, n);
};
console.log("Test 1 (2^10):", myPow(2.0, 10));
// Expected: 1024

// 4.	K-th Symbol in Grammar (779)	Medium
/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var kthGrammar = function (n, k) {
  // 1. Base Case: Row 1 only has a single '0'
  if (n === 1) return 0;

  // 2. Find the exact midpoint of the current row
  // Row n has length 2^(n-1), so half of that is 2^(n-2)
  let mid = Math.pow(2, n - 2);

  // 3. Decide which half 'k' falls into
  if (k <= mid) {
    // Left half: exact copy of the previous row
    return kthGrammar(n - 1, k);
  } else {
    // Right half: exact opposite of the previous row
    // (1 - 0 = 1, and 1 - 1 = 0)
    return 1 - kthGrammar(n - 1, k - mid);
  }
};
console.log("Test 1 (n=1, k=1):", kthGrammar(1, 1));
// Expected: 0 (Row 1: "0")

// 5. Generating All Subsets using Recursion. (78: Subsets)
Input: [1, 2, 3];
Output: [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]];

function subsets(arr) {
  const result = [];
  const current = [];

  function backtrack(index) {
    if (index === arr.length) {
      result.push([...current]);
      return;
    }

    // Pick
    current.push(arr[index]);
    backtrack(index + 1);

    // Undo pick
    current.pop();

    // Don't pick
    backtrack(index + 1);
  }

  backtrack(0);
  return result;
}
console.log(subsets([1, 2, 3]));

// 6. Subsets II	(90) Medium
/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var subsetsWithDup = function (nums) {
  // 1. Sort the array so duplicates are always adjacent
  nums.sort((a, b) => a - b);

  let result = [];
  let path = [];

  const backtrack = (startIndex) => {
    // Every state of 'path' is a valid subset, so save a COPY of it
    result.push([...path]);

    for (let i = startIndex; i < nums.length; i++) {
      // 2. The Duplicate Skip Rule:
      // If this isn't the first choice at this level (i > startIndex)
      // AND it's the same number we just tried, skip it!
      if (i > startIndex && nums[i] === nums[i - 1]) {
        continue;
      }

      // CHOOSE: Add the number to our current bowl
      path.push(nums[i]);

      // EXPLORE: Move to the next index to build deeper subsets
      backtrack(i + 1);

      // UNCHOOSE (Backtrack): Remove the number so we can try the next option
      path.pop();
    }
  };

  backtrack(0);
  return result;
};
console.log("Test 1:", subsetsWithDup([1, 2, 2]));
// Expected: [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]

// 7. Non-decreasing Subsequences (491)
/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var findSubsequences = function (nums) {
  let result = [];
  let path = [];

  const backtrack = (startIndex) => {
    // 1. Save the path as soon as it has at least 2 elements
    if (path.length >= 2) {
      result.push([...path]);
    }

    // 2. Local Guestbook: tracks numbers already used at THIS decision level
    let used = new Set();

    for (let i = startIndex; i < nums.length; i++) {
      // Skip if we already tried this exact value at this level
      if (used.has(nums[i])) continue;

      // Skip if it breaks the non-decreasing rule
      if (path.length > 0 && nums[i] < path[path.length - 1]) continue;

      // Mark as used for this level (do NOT delete on backtrack)
      used.add(nums[i]);

      // CHOOSE
      path.push(nums[i]);

      // EXPLORE
      backtrack(i + 1);

      // UNCHOOSE
      path.pop();
    }
  };

  backtrack(0);
  return result;
};
console.log("Test 1:", findSubsequences([4, 6, 7, 7]));
// Expected: [[4,6],[4,6,7],[4,6,7,7],[4,7],[4,7,7],[6,7],[6,7,7],[7,7]]

// 8. Sum of All Subset XOR Totals (1863) Easy
/**
 * @param {number[]} nums
 * @return {number}
 */
var subsetXORSum = function (nums) {
  // Helper function: 'index' is our current number, 'currentXor' is our running score
  const dfs = (index, currentXor) => {
    // 1. Base Case: We have made a decision for every number in the array
    if (index === nums.length) {
      return currentXor;
    }

    // 2. Choice A: INCLUDE nums[index] in the subset
    let include = dfs(index + 1, currentXor ^ nums[index]);

    // 3. Choice B: EXCLUDE nums[index] from the subset
    let exclude = dfs(index + 1, currentXor);

    // 4. Return the combined sum of both branches
    return include + exclude;
  };

  // Start at index 0 with a running XOR total of 0
  return dfs(0, 0);
};
console.log("Test 1:", subsetXORSum([1, 3]));
// Expected: 6 (Subsets: []->0, [1]->1, [3]->3, [1,3]->2. Total = 6)

// 9.	Combinations (77) Medium
/**
 * @param {number} n
 * @param {number} k
 * @return {number[][]}
 */
var combine = function (n, k) {
  let result = [];
  let path = [];

  const backtrack = (start) => {
    // 1. Base Case: Our combination has reached the exact target size 'k'
    if (path.length === k) {
      result.push([...path]); // Save a copy
      return;
    }

    // Pruning optimization: how many more numbers do we still need?
    let needed = k - path.length;
    // Stop early if there aren't enough numbers left from 'i' to 'n'
    let limit = n - needed + 1;

    for (let i = start; i <= limit; i++) {
      // CHOOSE: Add the number to our current combination
      path.push(i);

      // EXPLORE: Only look at numbers strictly greater than 'i'
      backtrack(i + 1);

      // UNCHOOSE: Remove the number to try the next option
      path.pop();
    }
  };

  backtrack(1);
  return result;
};
console.log("Test 1 (n=4, k=2):", combine(4, 2));
// Expected: [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]

// 10. Combination Sum (39) Medium
/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
var combinationSum = function (candidates, target) {
  // Optional but recommended: sort so we can stop early when a number is too big
  candidates.sort((a, b) => a - b);

  let result = [];
  let path = [];

  const backtrack = (startIndex, remaining) => {
    // 1. Base Case: We hit the exact target!
    if (remaining === 0) {
      result.push([...path]);
      return;
    }

    for (let i = startIndex; i < candidates.length; i++) {
      // Pruning: Since the array is sorted, if this number is too big,
      // every number after it is also too big. Stop the loop!
      if (candidates[i] > remaining) break;

      // CHOOSE: Pick the candidate
      path.push(candidates[i]);

      // EXPLORE: Pass 'i' (NOT i + 1) because we can reuse the same number!
      backtrack(i, remaining - candidates[i]);

      // UNCHOOSE: Remove the candidate to try the next option
      path.pop();
    }
  };

  backtrack(0, target);
  return result;
};
console.log("Test 1:", combinationSum([2, 3, 6, 7], 7));
// Expected: [[2, 2, 3], [7]]

// 11.	Combination Sum II (40) Medium
/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
var combinationSum2 = function (candidates, target) {
  // 1. Sort so duplicates are adjacent AND we can prune early
  candidates.sort((a, b) => a - b);

  let result = [];
  let path = [];

  const backtrack = (startIndex, remaining) => {
    // Base Case: Exact target reached!
    if (remaining === 0) {
      result.push([...path]);
      return;
    }

    for (let i = startIndex; i < candidates.length; i++) {
      // 2. Duplicate Skip Rule (from Subsets II):
      // Skip if we already tried this exact value at this decision level
      if (i > startIndex && candidates[i] === candidates[i - 1]) {
        continue;
      }

      // 3. Pruning (from Combination Sum):
      // Since the array is sorted, anything larger than 'remaining' ends the loop
      if (candidates[i] > remaining) {
        break;
      }

      // CHOOSE
      path.push(candidates[i]);

      // EXPLORE: Pass 'i + 1' because each coin can only be used once
      backtrack(i + 1, remaining - candidates[i]);

      // UNCHOOSE
      path.pop();
    }
  };

  backtrack(0, target);
  return result;
};
console.log("Test 1:", combinationSum2([10, 1, 2, 7, 6, 1, 5], 8));
// Expected: [[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]

// 12.	Combination Sum III (216) Medium
/**
 * @param {number} k
 * @param {number} n
 * @return {number[][]}
 */
var combinationSum3 = function (k, n) {
  let result = [];
  let path = [];

  const backtrack = (start, remaining) => {
    // 1. Base Case: We picked 'k' numbers
    if (path.length === k) {
      // Only save if they hit the exact target sum!
      if (remaining === 0) {
        result.push([...path]);
      }
      return;
    }

    // Loop through digits 1 to 9
    for (let i = start; i <= 9; i++) {
      // 2. Pruning: If 'i' is larger than what we need, all larger digits will fail too
      if (i > remaining) break;

      // CHOOSE
      path.push(i);

      // EXPLORE: Move to 'i + 1' since each digit can only be used once
      backtrack(i + 1, remaining - i);

      // UNCHOOSE
      path.pop();
    }
  };

  backtrack(1, n);
  return result;
};

console.log("Test 1 (k=3, n=9):", combinationSum3(3, 9));
// Expected: [[1, 2, 6], [1, 3, 5], [2, 3, 4]]

// 13.	Permutations (46)	Medium
/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var permute = function (nums) {
  let result = [];
  let path = [];
  // Checklist to track which indices are currently in 'path'
  let used = new Array(nums.length).fill(false);

  const backtrack = () => {
    // 1. Base Case: Every number has been placed in the permutation
    if (path.length === nums.length) {
      result.push([...path]); // Save a copy
      return;
    }

    // Always start from 0 because order matters!
    for (let i = 0; i < nums.length; i++) {
      // Skip if this number is already in our current path
      if (used[i]) continue;

      // CHOOSE: Place the number and check it off
      path.push(nums[i]);
      used[i] = true;

      // EXPLORE: Fill the remaining spots
      backtrack();

      // UNCHOOSE: Remove the number and uncheck it so other branches can use it
      path.pop();
      used[i] = false;
    }
  };

  backtrack();
  return result;
};
console.log("Test 1:", permute([1, 2, 3]));
// Expected: [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]

// 14.	Permutations II (47) Medium
/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var permuteUnique = function (nums) {
  // 1. Sort so identical numbers are always right next to each other
  nums.sort((a, b) => a - b);

  let result = [];
  let path = [];
  let used = new Array(nums.length).fill(false);

  const backtrack = () => {
    // Base Case: All numbers placed
    if (path.length === nums.length) {
      result.push([...path]);
      return;
    }

    for (let i = 0; i < nums.length; i++) {
      // Already in our current permutation
      if (used[i]) continue;

      // 2. The Twin Rule (Duplicate Skip):
      // If this number equals the previous number AND the previous number
      // is NOT currently used, skip it to avoid duplicate branches!
      if (i > 0 && nums[i] === nums[i - 1] && !used[i - 1]) {
        continue;
      }

      // CHOOSE
      path.push(nums[i]);
      used[i] = true;

      // EXPLORE
      backtrack();

      // UNCHOOSE
      path.pop();
      used[i] = false;
    }
  };

  backtrack();
  return result;
};
console.log("Test 1:", permuteUnique([1, 1, 2]));
// Expected: [[1, 1, 2], [1, 2, 1], [2, 1, 1]]

// 15.	Letter Combinations of a Phone Number (17)	Medium
/**
 * @param {string} digits
 * @return {string[]}
 */
var letterCombinations = function (digits) {
  // 1. Edge Case: Empty input should return an empty array (not [""])
  if (digits.length === 0) return [];

  // Phone keypad mapping
  const phoneMap = {
    2: "abc",
    3: "def",
    4: "ghi",
    5: "jkl",
    6: "mno",
    7: "pqrs",
    8: "tuv",
    9: "wxyz",
  };

  let result = [];
  let path = [];

  const backtrack = (index) => {
    // 2. Base Case: We have picked one letter for every digit
    if (index === digits.length) {
      result.push(path.join(""));
      return;
    }

    // Get the letters for the current digit
    let letters = phoneMap[digits[index]];

    for (let letter of letters) {
      // CHOOSE: Pick a letter for the current dial
      path.push(letter);

      // EXPLORE: Move to the next digit
      backtrack(index + 1);

      // UNCHOOSE: Remove the letter to try the next one on this dial
      path.pop();
    }
  };

  backtrack(0);
  return result;
};
console.log("Test 1 ('23'):", letterCombinations("23"));
// Expected: ["ad","ae","af","bd","be","bf","cd","ce","cf"]

// 16.	Generate Parentheses (22)	Medium
/**
 * @param {number} n
 * @return {string[]}
 */
var generateParenthesis = function (n) {
  let result = [];
  let path = [];

  const backtrack = (open, close) => {
    if (path.length === n * 2) {
      result.push(path.join(""));
      return;
    }

    if (open < n) {
      path.push("(");
      backtrack(open + 1, close);
      path.pop();
    }

    if (close < open) {
      path.push(")");
      backtrack(open, close + 1);
      path.pop();
    }
  };

  backtrack(0, 0);
  return result;
};
console.log("Test 1 (n = 3):", generateParenthesis(3));
// Expected: ["((()))","(()())","(())()","()(())","()()()"]

// 17.	Palindrome Partitioning (131)	Medium
/**
 * @param {string} s
 * @return {string[][]}
 */
var partition = function (s) {
  let result = [];
  let path = [];

  // Helper: Two-pointer check to see if s[left...right] is a palindrome
  const isPalindrome = (left, right) => {
    while (left < right) {
      if (s[left] !== s[right]) return false;
      left++;
      right--;
    }
    return true;
  };

  const backtrack = (start) => {
    // 1. Base Case: We sliced all the way to the end of the string
    if (start === s.length) {
      result.push([...path]); // Save a copy
      return;
    }

    // Try every possible ending index 'end' for our next slice
    for (let end = start; end < s.length; end++) {
      // 2. Pruning: Only proceed if the current slice is a valid palindrome
      if (!isPalindrome(start, end)) continue;

      // CHOOSE: Slice out the palindrome and add it to our path
      path.push(s.slice(start, end + 1));

      // EXPLORE: Continue slicing the remaining string starting at end + 1
      backtrack(end + 1);

      // UNCHOOSE: Remove the last slice to try a longer cut
      path.pop();
    }
  };

  backtrack(0);
  return result;
};
console.log("Test 1 ('aab'):", partition("aab"));
// Expected: [["a", "a", "b"], ["aa", "b"]]
