/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var partition = function (s) {
  let result = [];
  let path = [];

  const isPalindrome = (left, right) => {
    while (left < right) {
      if (s[left] !== s[right]) return false;
      left++;
      right--;
    }
    return true;
  };

  const backtrack = (start) => {
    if (start === s.length) {
      result.push([...path]);
      return;
    }

    for (let end = start; end < s.length; end++) {
      if (!isPalindrome(start, end)) continue;
      path.push(s.slice(start, end + 1));
      backtrack(end + 1);
      path.pop();
    }
  };
  backtrack(0);
  return result;
};

console.log("Test 1 ('aab'):", partition("aab"));
// Expected: [["a", "a", "b"], ["aa", "b"]]
