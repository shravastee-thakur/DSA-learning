var decodeString = function (s) {
  let stack = [];
  let currentString = "";
  let currentNum = 0;

  for (let i = 0; i < s.length; i++) {
    let char = s[i];

    if (!isNaN(char)) {
      currentNum = currentNum * 10 + Number(char);
    } else if (char === "[") {
      stack.push([currentString, currentNum]);
      currentString = "";
      currentNum = 0;
    } else if (char === "]") {
      let [prevString, multiplier] = stack.pop();
      currentString = prevString + currentString.repeat(multiplier);
    } else {
      currentString += char;
    }
  }

  return currentString;
};
console.log("Test 1:", decodeString("3[a]2[bc]"));
