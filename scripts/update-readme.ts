import fs from "fs";
import path from "path";

const SRC_PATH = path.join(process.cwd(), "src");
const README_PATH = path.join(process.cwd(), "README.md");
const PROGRESS_PATH = path.join(process.cwd(), "progress.json");

function countProblems() {
  const topics = fs.readdirSync(SRC_PATH);

  let totalSolved = 0;
  const topicStats: Record<string, number> = {};

  topics.forEach((topic) => {
    const topicPath = path.join(SRC_PATH, topic);

    if (fs.statSync(topicPath).isDirectory()) {
      const problems = fs
        .readdirSync(topicPath)
        .filter((file) =>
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

function updateProgress(
  totalSolved: number,
  topicStats: Record<string, number>,
) {
  const progress = JSON.parse(fs.readFileSync(PROGRESS_PATH, "utf-8"));

  progress.totalSolved = totalSolved;
  progress.topics = topicStats;

  fs.writeFileSync(PROGRESS_PATH, JSON.stringify(progress, null, 2));
}

function generateReadme(
  totalSolved: number,
  topicStats: Record<string, number>,
) {
  let topicsTable = "";

  for (const topic in topicStats) {
    topicsTable += `| ${topic} | ${topicStats[topic]} |\n`;
  }

  const content = `
# 🚀 DSA Journey in TypeScript

## 📊 Analytics

| Metric | Value |
|---|---|
| Problems Solved | ${totalSolved} |

---

# 📚 Topic Progress

| Topic | Solved |
|---|---|
${topicsTable}

---

# 🎯 Goal

Solve DSA consistently and improve problem solving skills.
`;

  fs.writeFileSync(README_PATH, content);
}

const { totalSolved, topicStats } = countProblems();

updateProgress(totalSolved, topicStats);

generateReadme(totalSolved, topicStats);

console.log("✅ README and progress updated");
