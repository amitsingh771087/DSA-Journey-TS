import fs from "fs";
import path from "path";

const SRC_PATH = path.join(process.cwd(), "src");
const README_PATH = path.join(process.cwd(), "README.md");

function countProblems() {
  const topics: string[] = fs.readdirSync(SRC_PATH);

  let totalSolved = 0;
  const topicStats: Record<string, number> = {};

  topics.forEach((topic: string) => {
    const topicPath = path.join(SRC_PATH, topic);

    if (fs.statSync(topicPath).isDirectory()) {
      const problems = fs
        .readdirSync(topicPath)
        .filter((file: string) =>
          fs.statSync(path.join(topicPath, file)).isDirectory(),
        );

      topicStats[topic] = problems.length;
      totalSolved += problems.length;
    }
  });

  return {
    totalSolved,
    topicStats,
  };
}

function generateProgressBar(total: number): string {
  const maxProblems = 100;
  const percentage = Math.min(Math.floor((total / maxProblems) * 100), 100);

  const filled = Math.floor(percentage / 10);
  const empty = 10 - filled;

  return `█`.repeat(filled) + `░`.repeat(empty) + ` ${percentage}%`;
}

function generateReadme(
  totalSolved: number,
  topicStats: Record<string, number>,
) {
  let topicsTable = "";

  for (const topic in topicStats) {
    topicsTable += `| ${topic} | ${topicStats[topic]} |\n`;
  }

  const progressBar = generateProgressBar(totalSolved);

  const content = `
# 🚀 DSA Journey in TypeScript

Welcome to my Data Structures & Algorithms journey repository.

---

# 📊 Analytics

| Metric | Value |
|---|---|
| Problems Solved | ${totalSolved} |

---

# 📈 Progress Bar

\`\`\`
${progressBar}
\`\`\`

---

# 📚 Topic Progress

| Topic | Solved |
|---|---|
${topicsTable}

---

# 🎯 Goal

Solve DSA consistently and improve problem solving skills.

---

Made with ❤️ by Amit Singh
`;

  fs.writeFileSync(README_PATH, content);
}

const { totalSolved, topicStats } = countProblems();

generateReadme(totalSolved, topicStats);

console.log("✅ README updated successfully");
