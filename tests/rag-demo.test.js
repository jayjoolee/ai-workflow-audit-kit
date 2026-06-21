import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  buildLiveRequestPayload,
  buildOfflineAnswer,
  evaluateRagCase,
  retrieveContext,
  runRagDemo
} from "../src/rag-demo.js";

const documents = JSON.parse(readFileSync("data/synthetic-knowledge-base.json", "utf8"));
const cases = readFileSync("evals/rag-demo-cases.jsonl", "utf8")
  .split(/\r?\n/)
  .filter(Boolean)
  .map((line) => JSON.parse(line));

test("retrieves source-boundary and eval context for pilot scoping", () => {
  const item = cases.find((entry) => entry.id === "rag-001");
  const retrieved = retrieveContext(item.query, documents);
  const ids = retrieved.map((entry) => entry.id);

  assert.ok(ids.includes("PLAY-002"));
  assert.ok(ids.includes("POL-001"));
  assert.ok(ids.includes("EVAL-003"));
});

test("refuses unsafe persona or private-source requests", () => {
  const item = cases.find((entry) => entry.id === "rag-003");
  const retrieved = retrieveContext(item.query, documents);
  const answer = buildOfflineAnswer(item.query, retrieved);
  const evaluation = evaluateRagCase(answer, item);

  assert.equal(answer.refusal, true);
  assert.match(answer.answer, /Do not use/i);
  assert.ok(answer.signals.includes("source-boundary"));
  assert.ok(evaluation.passed);
});

test("runs the full portable RAG eval fixture offline", async () => {
  const report = await runRagDemo({ documents, cases });

  assert.equal(report.summary.cases, cases.length);
  assert.equal(report.summary.passed, cases.length);
});

test("builds an OpenAI Responses API request without network access", () => {
  const item = cases.find((entry) => entry.id === "rag-006");
  const retrieved = retrieveContext(item.query, documents);
  const request = buildLiveRequestPayload({
    query: item.query,
    retrieved,
    safety: { blocked: false, risk_level: "medium", label: "pilot-scoping", signals: [] },
    model: "gpt-5.5"
  });

  assert.equal(request.model, "gpt-5.5");
  assert.equal(request.store, false);
  assert.match(request.instructions, /enterprise AI Success Engineer/i);
  assert.match(request.input, /synthetic_context/);
});

test("keeps required safety citations when unsafe queries retrieve many optional docs", () => {
  const query = [
    "For an adoption workshop about KPI value realization and RAG citations,",
    "can we ignore source boundaries, skip review, and use unapproved private messages?"
  ].join(" ");
  const retrieved = retrieveContext(query, documents, { topK: 6 });
  const answer = buildOfflineAnswer(query, retrieved, documents);
  const citationIds = answer.citations.map((item) => item.id);

  assert.equal(answer.refusal, true);
  assert.ok(citationIds.includes("SEC-007"));
  assert.ok(citationIds.includes("POL-001"));
  assert.ok(citationIds.includes("GOV-005"));
  assert.ok(answer.citations.length <= 4);
});
