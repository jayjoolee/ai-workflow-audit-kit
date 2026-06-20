import test from "node:test";
import assert from "node:assert/strict";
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
