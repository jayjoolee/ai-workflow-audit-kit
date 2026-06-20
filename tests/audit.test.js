import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { auditProgram, auditStep, renderMarkdown } from "../src/audit.js";

test("scores repetitive low-judgment steps as strong AI candidates", () => {
  const result = auditStep({
    name: "Normalize recurring survey exports",
    owner: "Analyst",
    inputs: ["Survey exports"],
    tools: ["Spreadsheet"],
    pain_points: ["Manual cleaning", "Repeated grouping logic"],
    frequency: "monthly",
    time_hours: 5,
    repeatability: 5,
    human_judgment: 2,
    data_sensitivity: 2
  }, 0);

  assert.equal(result.ai_fit_label, "high");
  assert.match(result.suggested_ai_pattern, /normalization/i);
});

test("keeps high-judgment sensitive steps under strict human review", () => {
  const result = auditStep({
    name: "Review sensitive recommendations",
    owner: "Senior reviewer",
    inputs: ["Draft", "Sensitive comments"],
    tools: ["Docs"],
    pain_points: ["Subtle wording risks"],
    frequency: "monthly",
    time_hours: 3,
    repeatability: 2,
    human_judgment: 5,
    data_sensitivity: 4
  }, 0);

  assert.equal(result.human_review, "Mandatory senior review before output leaves the team");
});

test("renders a markdown report with workflow map and KPI sections", () => {
  const report = auditProgram({
    context: {
      organization: "Synthetic team",
      scope: "One workflow",
      note: "No company data."
    },
    workflows: [
      {
        id: "demo",
        name: "Demo Workflow",
        business_goal: "Reduce manual reporting time.",
        current_baseline: {
          cycle_time_hours: 10,
          handoffs: 2,
          rework_rate_percent: 10,
          stakeholder_satisfaction: 4
        },
        stakeholders: [{ role: "Sponsor", need: "Clear output" }],
        constraints: ["Human approval required"],
        current_steps: [
          {
            name: "Draft report",
            owner: "Owner",
            inputs: ["Notes"],
            tools: ["Docs"],
            pain_points: ["Blank page"],
            frequency: "weekly",
            time_hours: 4,
            repeatability: 4,
            human_judgment: 3,
            data_sensitivity: 2
          }
        ]
      }
    ]
  });

  const markdown = renderMarkdown(report);
  assert.match(markdown, /Workflow Map/);
  assert.match(markdown, /KPI Recommendations/);
});

test("validates required workflow fields before auditing", () => {
  assert.throws(
    () => auditProgram({
      context: {
        organization: "Synthetic team",
        scope: "Broken workflow",
        note: "No company data."
      },
      workflows: [
        {
          id: "broken",
          name: "Broken Workflow",
          current_steps: []
        }
      ]
    }),
    /Invalid workflow input/
  );
});

test("includes score breakdown and evidence recommendations", () => {
  const result = auditStep({
    name: "Follow up on adoption",
    owner: "Program owner",
    inputs: ["Action plans"],
    tools: ["Spreadsheet"],
    pain_points: ["Follow-up slips"],
    frequency: "monthly",
    time_hours: 6,
    repeatability: 4,
    human_judgment: 3,
    data_sensitivity: 3
  }, 0);

  assert.equal(typeof result.score_breakdown.repeatability, "number");
  assert.match(result.evidence_to_collect, /adoption/i);
});

test("caps strict-review steps so sensitive work is not recommended as high automation", () => {
  const result = auditStep({
    name: "Normalize sensitive case notes",
    owner: "Analyst",
    inputs: ["Case notes"],
    tools: ["Spreadsheet"],
    pain_points: ["Manual cleaning", "Repeated grouping logic", "Slow review"],
    frequency: "weekly",
    time_hours: 8,
    repeatability: 5,
    human_judgment: 2,
    data_sensitivity: 5
  }, 0);

  assert.equal(result.risk_tier, "strict-review");
  assert.notEqual(result.ai_fit_label, "high");
  assert.match(result.recommendation, /privacy|security|senior-review/i);
});

test("rejects out-of-range numeric values through schema validation", () => {
  assert.throws(
    () => auditProgram({
      context: {
        organization: "Synthetic team",
        scope: "Invalid ranges",
        note: "No company data."
      },
      workflows: [
        {
          id: "invalid",
          name: "Invalid Workflow",
          business_goal: "Test validation.",
          current_baseline: {
            cycle_time_hours: 0,
            handoffs: -1,
            rework_rate_percent: 120,
            stakeholder_satisfaction: 6
          },
          stakeholders: [{ role: "Sponsor", need: "Clear output" }],
          constraints: ["Human approval required"],
          current_steps: [
            {
              name: "Broken step",
              owner: "Owner",
              inputs: ["Notes"],
              tools: ["Docs"],
              pain_points: ["Blank page"],
              frequency: "weekly",
              time_hours: -1,
              repeatability: 99,
              human_judgment: 0,
              data_sensitivity: 7
            }
          ]
        }
      ]
    }),
    /Invalid workflow input/
  );
});

test("CLI infers JSON format from output extension", () => {
  const dir = mkdtempSync(join(tmpdir(), "aiwak-"));
  const outputPath = join(dir, "audit.json");

  execFileSync(process.execPath, [
    "src/index.js",
    "data/sample-workflows.json",
    outputPath,
    "--generated-at",
    "2026-06-20T00:00:00.000Z"
  ]);

  const output = JSON.parse(readFileSync(outputPath, "utf8"));
  assert.equal(output.generated_at, "2026-06-20T00:00:00.000Z");
});

test("CLI rejects unknown flags and format mismatches", () => {
  const unknown = spawnSync(process.execPath, [
    "src/index.js",
    "data/sample-workflows.json",
    "examples/tmp.md",
    "--yaml"
  ], { encoding: "utf8" });

  assert.notEqual(unknown.status, 0);
  assert.match(unknown.stderr, /Unknown flag/);

  const mismatch = spawnSync(process.execPath, [
    "src/index.js",
    "data/sample-workflows.json",
    "examples/tmp.json",
    "--format",
    "md"
  ], { encoding: "utf8" });

  assert.notEqual(mismatch.status, 0);
  assert.match(mismatch.stderr, /extension does not match/i);
});

test("public-safety scan ignores its own generic denylist", () => {
  const result = spawnSync("npm", ["run", "check:public"], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /passed/i);
});
