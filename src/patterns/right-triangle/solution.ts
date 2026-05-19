/*
Problem: Right Triangle Pattern

Print the following pattern for given n.

Example:

Input:
4

Output:
*
* *
* * *
* * * *

Rules:
- Use nested loops
- Return the pattern as string
- Avoid extra spaces at line endings
*/

import { PatternFunction } from "./types";

const rightTriangle: PatternFunction = (n) => {
  // Write your solution here

  let result = "";
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= i; j++) {
      result += "*";
      if (j !== i) {
        result += " ";
      }
    }
    result += "\n";
  }

  return result;
};

export default rightTriangle;
