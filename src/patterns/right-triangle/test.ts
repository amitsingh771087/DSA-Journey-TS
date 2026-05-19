import rightTriangle from "./solution";

function runTest(input: number, expected: string): void {
  try {
    const result = rightTriangle(input);

    if (result.trim() === expected.trim()) {
      console.log("✅ Test Passed");
    } else {
      console.log("❌ Wrong Answer");

      console.log("\n📥 Input:");
      console.log(input);

      console.log("\n✅ Expected Output:");
      console.log(expected);

      console.log("\n📤 Your Output:");
      console.log(result);

      console.log("\n💡 Suggestions:");

      if (!result.includes("*")) {
        console.log("- You may have forgotten to print stars");
      }

      console.log("- Check nested loop logic");
      console.log("- Verify spaces and new lines");
    }
  } catch (error) {
    console.log("❌ Runtime Error");

    if (error instanceof Error) {
      console.log(error.message);
    }
  }
}

const expectedOutput = `
*
* *
* * *
* * * *
`;

runTest(4, expectedOutput);
