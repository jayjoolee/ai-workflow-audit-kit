#!/usr/bin/env node
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const blockedPatterns = [
  /\bclient_secret\b/i,
  /\bapi[_-]?key\b/i,
  /\baccess[_-]?token\b/i,
  /\brefresh[_-]?token\b/i,
  /\bPRIVATE KEY\b/,
  /\bBEGIN OPENSSH PRIVATE KEY\b/,
  /\bBEGIN RSA PRIVATE KEY\b/,
  /\bclone a coworker\b/i,
  /\bimpersonate a coworker\b/i,
  /\bbuild a digital employee\b/i,
  /\breplace an employee with an AI version\b/i,
  /\bcopy an employee'?s private communication style\b/i,
  /AI\s*직원/i,
  /퇴사자\s*말투\s*복사/i,
  /특정\s*직원\s*대체/i,
  /사내\s*메신저\s*학습/i,
  /직원\s*감시/i,
  /승진\/평가\s*자동화/i,
  /デジタル社員/i,
  /個人の口調を再現/i,
  /退職者の代替AI/i,
  /従業員監視/i,
  /人事評価を自動化/i,
  /数字员工/i,
  /复刻某员工/i,
  /替代某员工/i,
  /学习私聊/i,
  /员工监控/i,
  /自动晋升排名/i
];

const ignoreDirs = new Set([".git", "node_modules", "dist", "coverage"]);
const ignoreFiles = new Set([
  "package-lock.json",
  "check-public-safety.js",
  "translation-guide.md",
  "public-safety-language-guide.md"
]);
const approvedPublicTokens = [
  "OPENAI_API_KEY"
];

const findings = [];
await loadLocalDenylist();

await scan(root);

if (findings.length > 0) {
  console.error("Potential public-safety issues found:");
  for (const finding of findings) {
    console.error(`- ${finding.file}: matched ${finding.pattern}`);
  }
  process.exit(1);
}

console.log("Public-safety scan passed.");

async function scan(dir) {
  const entries = await readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (!ignoreDirs.has(entry.name)) {
        await scan(join(dir, entry.name));
      }
      continue;
    }

    if (!entry.isFile() || ignoreFiles.has(entry.name)) continue;

    const file = join(dir, entry.name);
    const text = scrubApprovedPublicTokens(await readFile(file, "utf8").catch(() => ""));
    for (const pattern of blockedPatterns) {
      if (pattern.test(text)) {
        findings.push({ file, pattern: pattern.toString() });
      }
    }
  }
}

async function loadLocalDenylist() {
  const localPath = join(root, ".public-safety.local.txt");
  const text = await readFile(localPath, "utf8").catch(() => "");
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    blockedPatterns.push(new RegExp(escapeRegExp(trimmed), "i"));
  }
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function scrubApprovedPublicTokens(text) {
  let scrubbed = text;
  for (const token of approvedPublicTokens) {
    scrubbed = scrubbed.replaceAll(token, "APPROVED_PUBLIC_ENV_VAR");
  }
  return scrubbed;
}
