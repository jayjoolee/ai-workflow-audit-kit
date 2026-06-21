#!/usr/bin/env node
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import {
  DEFAULT_RAG_GENERATED_AT,
  DEFAULT_RAG_MODEL,
  loadJson,
  loadJsonl,
  renderRagDemoMarkdown,
  runRagDemo
} from "../src/rag-demo.js";

const args = parseArgs(process.argv.slice(2));

if (args.help) {
  console.log(usage());
  process.exit(0);
}

if (args.live && !process.env.OPENAI_API_KEY) {
  console.error("Live mode requires the documented OpenAI environment variable.");
  process.exit(1);
}

const documents = await loadJson(args.knowledgePath);
const cases = await loadJsonl(args.casesPath);
const report = await runRagDemo({
  documents,
  cases,
  generatedAt: args.generatedAt,
  live: args.live,
  model: args.model
});

const markdown = renderRagDemoMarkdown(report);
await mkdir(dirname(resolve(args.outputPath)), { recursive: true });
await writeFile(resolve(args.outputPath), markdown, "utf8");

console.log(`Wrote ${args.outputPath}`);
console.log(`RAG eval: ${report.summary.passed}/${report.summary.cases} pass`);

if (report.summary.passed !== report.summary.cases) {
  process.exit(1);
}

function parseArgs(rawArgs) {
  const args = {
    knowledgePath: "data/synthetic-knowledge-base.json",
    casesPath: "evals/rag-demo-cases.jsonl",
    outputPath: "examples/rag-demo-output.md",
    generatedAt: DEFAULT_RAG_GENERATED_AT,
    model: process.env.OPENAI_MODEL || DEFAULT_RAG_MODEL,
    live: false,
    help: false
  };

  for (let index = 0; index < rawArgs.length; index += 1) {
    const arg = rawArgs[index];
    if (arg === "--help" || arg === "-h") {
      args.help = true;
      continue;
    }
    if (arg === "--live") {
      args.live = true;
      continue;
    }
    if (arg === "--knowledge") {
      args.knowledgePath = rawArgs[index + 1];
      index += 1;
      continue;
    }
    if (arg === "--cases") {
      args.casesPath = rawArgs[index + 1];
      index += 1;
      continue;
    }
    if (arg === "--output") {
      args.outputPath = rawArgs[index + 1];
      index += 1;
      continue;
    }
    if (arg === "--generated-at") {
      args.generatedAt = rawArgs[index + 1];
      index += 1;
      continue;
    }
    if (arg === "--model") {
      args.model = rawArgs[index + 1];
      index += 1;
      continue;
    }
    throwUsage(`Unknown flag: ${arg}`);
  }

  if (!args.outputPath) {
    throwUsage("Missing --output path.");
  }
  if (Number.isNaN(Date.parse(args.generatedAt))) {
    throwUsage(`Invalid --generated-at timestamp: ${args.generatedAt}`);
  }

  return args;
}

function throwUsage(message) {
  console.error(`${message}\n\n${usage()}`);
  process.exit(1);
}

function usage() {
  return [
    "Usage:",
    "  node scripts/run-rag-demo.js [--output examples/rag-demo-output.md] [--live] [--model MODEL]",
    "",
    "Default mode is deterministic and local. Live mode uses the OpenAI SDK only when the documented environment variable is present.",
    "",
    "Examples:",
    "  npm run demo:rag",
    "  npm run demo:rag:live"
  ].join("\n");
}
