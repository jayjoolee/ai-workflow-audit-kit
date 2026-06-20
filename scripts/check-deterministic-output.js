#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { auditProgram, renderMarkdown } from "../src/audit.js";

const GENERATED_AT = "2026-06-20T00:00:00.000Z";

const input = JSON.parse(await readFile("data/sample-workflows.json", "utf8"));
const report = auditProgram(input, { generatedAt: GENERATED_AT });

const expectedMarkdown = renderMarkdown(report);
const expectedJson = `${JSON.stringify(report, null, 2)}\n`;

const actualMarkdown = await readFile("examples/sample-audit.md", "utf8");
const actualJson = await readFile("examples/sample-audit.json", "utf8");

const failures = [];
if (actualMarkdown !== expectedMarkdown) {
  failures.push("examples/sample-audit.md is not synchronized with data/sample-workflows.json");
}
if (actualJson !== expectedJson) {
  failures.push("examples/sample-audit.json is not synchronized with data/sample-workflows.json");
}

if (failures.length > 0) {
  console.error("Deterministic output check failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  console.error("Run npm run audit && npm run audit:json and commit the updated examples.");
  process.exit(1);
}

console.log("Deterministic output check passed.");
