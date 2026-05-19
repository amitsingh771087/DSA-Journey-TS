import squarePattern from "./solution";

function runTest(input: number, expected: string): void {
  try {
    const result = squarePattern(input);

    if (!result || result.trim() === "") {
      console.log("❌ Error: No output returned");
      console.log(
        "💡 Suggestion: Make sure you return the final pattern string",
      );
      return;
    }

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

      if (result.split("\n").length !== expected.split("\n").length) {
        console.log("- Check your outer loop logic");
      }

      console.log("- Verify spaces and new lines carefully");
    }
  } catch (error) {
    console.log("❌ Runtime Error");

    if (error instanceof Error) {
      console.log("\nError Message:");
      console.log(error.message);
    }

    console.log("\n💡 Suggestions:");
    console.log("- Check loop conditions");
    console.log("- Make sure variables are initialized");
    console.log("- Ensure you return a string");
  }
}

const expectedOutput = `
* * *
* * *
* * *
`;

runTest(3, expectedOutput);
