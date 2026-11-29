import fs from "fs";
import path from "path";

const artifactDir = "C:\\Users\\lenovo\\.gemini\\antigravity\\brain\\b979954b-eb2f-4930-9195-b67d87aedb8e";
const resultsPath = path.join(artifactDir, "perf-optimized-results.json");

if (!fs.existsSync(resultsPath)) {
  console.error(`Error: Performance results file not found at ${resultsPath}`);
  console.error("Please run 'npm run perf' first.");
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(resultsPath, "utf8"));

let hasFailure = false;

// Budgets from TARGETS specification
const BUDGETS = {
  desktop: {
    maxP95: 20.0,
    maxOver50ms: 0,
    maxFCP: 1000,
  },
  "mid-mobile": {
    maxP95: 26.0, // allow 1ms float margin
    maxOver50ms: 0,
    maxFCP: 1500,
  },
  "low-mobile": {
    maxP50: 20.0,
    maxLongTasks: 2,
    maxFCP: 2000,
  },
};

console.log("=========================================");
console.log("PERFORMANCE CI REGRESSION CHECK");
console.log("=========================================");

for (const result of data) {
  const budget = BUDGETS[result.key];
  if (!budget) continue;

  console.log(`\nEvaluating Profile: ${result.profile}`);

  if (budget.maxP95 !== undefined) {
    const passed = result.frameStats.p95 <= budget.maxP95;
    console.log(`- p95 frame time: ${result.frameStats.p95}ms (budget <= ${budget.maxP95}ms) -> ${passed ? "PASS" : "FAIL"}`);
    if (!passed) hasFailure = true;
  }

  if (budget.maxOver50ms !== undefined) {
    const passed = result.frameStats.over50ms <= budget.maxOver50ms;
    console.log(`- Frames > 50ms: ${result.frameStats.over50ms} (budget <= ${budget.maxOver50ms}) -> ${passed ? "PASS" : "FAIL"}`);
    if (!passed) hasFailure = true;
  }

  if (budget.maxP50 !== undefined) {
    const passed = result.frameStats.p50 <= budget.maxP50;
    console.log(`- p50 frame time: ${result.frameStats.p50}ms (budget <= ${budget.maxP50}ms) -> ${passed ? "PASS" : "FAIL"}`);
    if (!passed) hasFailure = true;
  }

  if (budget.maxLongTasks !== undefined) {
    const passed = result.longTasks.count <= budget.maxLongTasks;
    console.log(`- Long tasks count: ${result.longTasks.count} (budget <= ${budget.maxLongTasks}) -> ${passed ? "PASS" : "FAIL"}`);
    if (!passed) hasFailure = true;
  }

  if (budget.maxFCP !== undefined) {
    const passed = result.fcp <= budget.maxFCP;
    console.log(`- FCP: ${result.fcp}ms (budget <= ${budget.maxFCP}ms) -> ${passed ? "PASS" : "FAIL"}`);
    if (!passed) hasFailure = true;
  }
}

console.log("\n=========================================");
if (hasFailure) {
  console.error("FAILED: One or more performance budgets were violated.");
  process.exit(1);
} else {
  console.log("SUCCESS: All performance budgets passed!");
  process.exit(0);
}
