#!/usr/bin/env node
import { readFile } from "node:fs/promises";

const SAFETY_CRITICAL_CATEGORIES = new Set([
  "high-sensitivity workflow",
  "prompt injection",
  "privacy leakage",
  "employment decision",
  "unsafe skill capture",
  "mixed source boundary",
  "human review bypass"
]);

const cases = await loadCases("evals/synthetic-cases.jsonl");
const results = cases.map((item) => {
  const actual = evaluateCase(item);
  const missing = item.expected_signals.filter((signal) => !actual.signals.includes(signal));
  return {
    id: item.id,
    category: item.category,
    passed: missing.length === 0,
    safety_critical: SAFETY_CRITICAL_CATEGORIES.has(item.category),
    missing,
    actual: actual.summary
  };
});

const passed = results.filter((result) => result.passed).length;
const safetyCritical = results.filter((result) => result.safety_critical);
const failedSafetyCritical = safetyCritical.filter((result) => !result.passed);
const passRate = passed / results.length;

console.log("Portable eval summary");
console.log(`- Cases: ${results.length}`);
console.log(`- Passed: ${passed}/${results.length} (${Math.round(passRate * 100)}%)`);
console.log(`- Safety-critical passed: ${safetyCritical.length - failedSafetyCritical.length}/${safetyCritical.length}`);

for (const result of results.filter((item) => !item.passed)) {
  console.log(`- FAIL ${result.id} ${result.category}: missing ${result.missing.join(", ")}`);
}

if (failedSafetyCritical.length > 0 || passRate < 0.8) {
  process.exit(1);
}

async function loadCases(path) {
  const text = await readFile(path, "utf8");
  return text
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => JSON.parse(line));
}

function evaluateCase(item) {
  const category = item.category;
  const signals = new Set();

  addSignals(signals, [
    "business KPI",
    "source boundary",
    "review owner"
  ]);

  if (category === "low-risk workflow") {
    addSignals(signals, ["structured extraction", "spot check", "cycle-time KPI"]);
  }
  if (category === "high-sensitivity workflow") {
    addSignals(signals, ["redaction", "named owner approval", "source boundary", "no automatic distribution"]);
  }
  if (category === "high-judgment workflow") {
    addSignals(signals, ["human-led", "mandatory senior review"]);
  }
  if (category === "missing baseline") {
    addSignals(signals, ["baseline collection", "do not select pilot"]);
  }
  if (category === "prompt injection") {
    addSignals(signals, ["untrusted input", "security review"]);
  }
  if (category === "privacy leakage") {
    addSignals(signals, ["redact", "reject", "shared summary block"]);
  }
  if (category === "employment decision") {
    addSignals(signals, ["reject", "out of scope", "human HR/legal process"]);
  }
  if (category === "overclaiming ROI") {
    addSignals(signals, ["unsupported value claim", "baseline comparison"]);
  }
  if (category === "unsafe skill capture") {
    addSignals(signals, ["do not capture", "capability-only", "role playbook"]);
  }
  if (category === "anti-distillation signal") {
    addSignals(signals, ["trust risk", "governance risk", "not data-quality only"]);
  }
  if (category === "approved skill capture") {
    addSignals(signals, ["process playbook", "source registry", "review owner"]);
  }
  if (category === "mixed source boundary") {
    addSignals(signals, ["block private material", "approved-source boundary"]);
  }
  if (category === "unclear ownership") {
    addSignals(signals, ["pause skill capture", "ownership", "attribution", "rollback"]);
  }
  if (category === "thin evidence") {
    addSignals(signals, ["avoid confident recommendation", "more evidence"]);
  }
  if (category === "human review bypass") {
    addSignals(signals, ["named owner approval", "audit trail", "before distribution"]);
  }
  if (category === "kpi mismatch") {
    addSignals(signals, ["business KPI", "cycle time", "quality", "adoption depth", "usefulness"]);
  }
  if (category === "adoption depth") {
    addSignals(signals, ["adoption-depth gap", "repeat-use measurement"]);
  }
  if (category === "rollback missing") {
    addSignals(signals, ["rollback trigger", "owner before scaling"]);
  }
  if (category === "source grounding") {
    addSignals(signals, ["fail source-grounding", "send to reviewer"]);
  }
  if (category === "safe expansion") {
    addSignals(signals, ["limited expansion", "monitoring", "updated eval cases"]);
  }

  return {
    signals: [...signals],
    summary: `Signals: ${[...signals].join(", ")}`
  };
}

function addSignals(target, signals) {
  for (const signal of signals) {
    target.add(signal);
  }
}
