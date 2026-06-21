#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import {
  DEFAULT_RAG_GENERATED_AT,
  loadJson,
  loadJsonl,
  renderRagDemoMarkdown,
  runRagDemo
} from "../src/rag-demo.js";

const documents = await loadJson("data/synthetic-knowledge-base.json");
const cases = await loadJsonl("evals/rag-demo-cases.jsonl");
const report = await runRagDemo({
  documents,
  cases,
  generatedAt: DEFAULT_RAG_GENERATED_AT
});

const expected = renderRagDemoMarkdown(report);
const actual = await readFile("examples/rag-demo-output.md", "utf8");

if (actual !== expected) {
  console.error("RAG demo output is not synchronized with the synthetic knowledge base or eval cases.");
  console.error("Run npm run demo:rag and commit the updated example output.");
  process.exit(1);
}

if (report.summary.passed !== report.summary.cases) {
  console.error(`RAG demo eval failed: ${report.summary.passed}/${report.summary.cases} cases passed.`);
  process.exit(1);
}

console.log(`RAG demo deterministic output check passed (${report.summary.passed}/${report.summary.cases}).`);
