#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { auditProgram, renderMarkdown } from "./audit.js";

const [inputPath, outputPath, formatFlag] = process.argv.slice(2);

if (!inputPath || !outputPath) {
  console.error("Usage: node src/index.js <input.json> <output.md|output.json> [--json]");
  process.exit(1);
}

const input = JSON.parse(await readFile(resolve(inputPath), "utf8"));
const report = auditProgram(input);
const output = formatFlag === "--json"
  ? `${JSON.stringify(report, null, 2)}\n`
  : renderMarkdown(report);

await mkdir(dirname(resolve(outputPath)), { recursive: true });
await writeFile(resolve(outputPath), output, "utf8");

console.log(`Wrote ${outputPath}`);
