#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, extname, resolve } from "node:path";
import { auditProgram, renderMarkdown } from "./audit.js";

const args = parseArgs(process.argv.slice(2));

if (args.help) {
  console.log(usage());
  process.exit(0);
}

let report;
let output;

try {
  const input = JSON.parse(await readFile(resolve(args.inputPath), "utf8"));
  report = auditProgram(input, { generatedAt: args.generatedAt });
  output = args.format === "json"
    ? `${JSON.stringify(report, null, 2)}\n`
    : renderMarkdown(report);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

await mkdir(dirname(resolve(args.outputPath)), { recursive: true });
await writeFile(resolve(args.outputPath), output, "utf8");

console.log(`Wrote ${args.outputPath}`);

function parseArgs(rawArgs) {
  if (rawArgs.includes("--help") || rawArgs.includes("-h")) {
    return { help: true };
  }

  const positionals = [];
  let format;
  let generatedAt;

  for (let index = 0; index < rawArgs.length; index += 1) {
    const arg = rawArgs[index];
    if (arg === "--json") {
      format = "json";
      continue;
    }
    if (arg === "--format") {
      format = rawArgs[index + 1];
      index += 1;
      continue;
    }
    if (arg === "--generated-at") {
      generatedAt = rawArgs[index + 1];
      index += 1;
      continue;
    }
    if (arg.startsWith("--")) {
      throwUsage(`Unknown flag: ${arg}`);
    }
    positionals.push(arg);
  }

  const [inputPath, outputPath] = positionals;
  if (!inputPath || !outputPath || positionals.length !== 2) {
    throwUsage("Expected exactly two positional arguments: <input.json> <output.md|output.json>.");
  }

  const inferredFormat = inferFormat(outputPath);
  const resolvedFormat = format || inferredFormat;
  if (!["md", "json"].includes(resolvedFormat)) {
    throwUsage(`Unsupported format: ${format}. Use md or json.`);
  }
  if (resolvedFormat !== inferredFormat) {
    throwUsage(`Output extension does not match format: ${outputPath} with --format ${resolvedFormat}.`);
  }
  if (generatedAt && Number.isNaN(Date.parse(generatedAt))) {
    throwUsage(`Invalid --generated-at timestamp: ${generatedAt}`);
  }

  return { inputPath, outputPath, format: resolvedFormat, generatedAt };
}

function inferFormat(outputPath) {
  const extension = extname(outputPath).toLowerCase();
  if (extension === ".json") return "json";
  if (extension === ".md" || extension === ".markdown") return "md";
  throwUsage(`Cannot infer output format from extension: ${outputPath}. Use .md or .json.`);
}

function throwUsage(message) {
  console.error(`${message}\n\n${usage()}`);
  process.exit(1);
}

function usage() {
  return [
    "Usage:",
    "  ai-workflow-audit <input.json> <output.md|output.json> [--format md|json] [--generated-at ISO_TIMESTAMP]",
    "",
    "Examples:",
    "  npm run audit",
    "  node src/index.js data/sample-workflows.json examples/sample-audit.md",
    "  node src/index.js data/sample-workflows.json examples/sample-audit.json --format json"
  ].join("\n");
}
