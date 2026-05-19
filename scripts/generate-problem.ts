import fs from "fs";
import path from "path";

const [, , topic, problemName] = process.argv;

if (!topic || !problemName) {
  console.log("❌ Usage:");
  console.log("npm run generate <topic> <problem-name>");
  process.exit(1);
}

const basePath = path.join(process.cwd(), "src", topic, problemName);

if (fs.existsSync(basePath)) {
  console.log("❌ Problem folder already exists");
  process.exit(1);
}

fs.mkdirSync(basePath, { recursive: true });

const typesContent = `
export type PatternFunction = (n: number) => string;
`;

const solutionContent = `
/*
Problem: ${problemName}

Write your solution here.

Example:

Input:
4

Output:
*
* *
* * *
* * * *
*/

import { PatternFunction } from "./types";

const solution: PatternFunction = (n) => {

  let result = "";



  return result;
};

export default solution;
`;

const testContent = `
import solution from "./solution";

function runTest(
  input: number,
  expected: string
): void {
  try {
    const result = solution(input);

    if (result.trim() === expected.trim()) {
      console.log("✅ Test Passed");
    } else {
      console.log("❌ Wrong Answer");

      console.log("\\n📥 Input:");
      console.log(input);

      console.log("\\n✅ Expected Output:");
      console.log(expected);

      console.log("\\n📤 Your Output:");
      console.log(result);
    }
  } catch (error) {
    console.log("❌ Runtime Error");

    if (error instanceof Error) {
      console.log(error.message);
    }
  }
}

const expectedOutput = \`
\`;

runTest(4, expectedOutput);
`;

const readmeContent = `
# ${problemName}

## Problem Statement

Write the problem description here.

---

## Example

Input:

\`\`\`txt
4
\`\`\`

Output:

\`\`\`txt

\`\`\`

---

## Goal

- Nested loops
- Pattern building
`;

fs.writeFileSync(path.join(basePath, "types.ts"), typesContent);

fs.writeFileSync(path.join(basePath, "solution.ts"), solutionContent);

fs.writeFileSync(path.join(basePath, "test.ts"), testContent);

fs.writeFileSync(path.join(basePath, "README.md"), readmeContent);

console.log(`✅ Problem "${problemName}" created inside "${topic}"`);
