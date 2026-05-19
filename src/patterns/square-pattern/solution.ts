import type { PatternFunction } from "./types.js";

const squarePattern: PatternFunction = (n) => {
  let result = "";

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      result += "*";

      // Avoid extra space at end
      if (j !== n - 1) {
        result += " ";
      }
    }

    result += "\n";
  }

  return result;
};

export default squarePattern;
