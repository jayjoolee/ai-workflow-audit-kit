# AI Workflow Audit Kit

AI Workflow Audit Kit is a public-safe enterprise AI adoption framework for mapping workflows, selecting safe AI pilot candidates, and defining measurable value-realization KPIs.

It is designed for AI Success, AI Deployment, enterprise enablement, and workflow transformation conversations where the hard part is not "Can an AI model do something?" but:

- Which workflow step should be changed first?
- What should stay human-owned?
- What risks must be controlled before rollout?
- Which KPIs prove real adoption and business value?

This repository uses fictional sample workflows only. No employer, customer, or personal data is included.

## 30-Second Demo

```bash
npm run audit
```

Input: a messy enterprise workflow with baselines, stakeholders, constraints, steps, pain points, and sensitivity ratings.

Output: [`examples/sample-audit.md`](examples/sample-audit.md), which includes:

- workflow map
- safe, sequenced AI pilot candidates
- human-review guardrails
- pilot evaluation plan
- value-realization KPIs
- adoption roadmap

## What This Demonstrates

This repo demonstrates how I would structure the first 1-2 customer or internal stakeholder conversations before an enterprise AI pilot:

- workflow discovery and prioritization
- technical-to-business translation
- human-in-the-loop design
- adoption roadmap sequencing
- value-realization measurement
- public-safe artifact design for enterprise contexts

The goal is not to automate everything. The goal is to identify the safest high-leverage workflow changes and the evidence needed to scale them.

## Why This Matters For Enterprise AI Adoption

Enterprise AI adoption often fails because teams jump straight from "AI capability" to "tool rollout." The missing middle is workflow diagnosis:

- where the work actually happens
- who owns each step
- which inputs are safe
- where human judgment is required
- how value will be measured after deployment

This kit makes that middle layer explicit.

## What It Produces

Given a workflow JSON file, the kit generates:

1. Workflow map
2. Safe, sequenced AI pilot candidates
3. Risk and guardrail recommendations
4. Pilot evaluation plan
5. KPI recommendations
6. Adoption roadmap

Example flow:

```text
sample workflow documents
  -> workflow map
  -> AI fit scoring
  -> safe AI pilot candidates
  -> risks and guardrails
  -> pilot evaluation plan
  -> KPI recommendations
  -> adoption roadmap
```

## Quick Start

```bash
npm install
npm run audit
```

This creates:

```text
examples/sample-audit.md
```

To generate JSON:

```bash
npm run audit:json
```

Run tests:

```bash
npm test
```

Run a public-safety scan before publishing:

```bash
npm run check:public
```

## Sample Input

The sample data lives in [`data/sample-workflows.json`](data/sample-workflows.json). Each workflow includes:

- business goal
- current baseline
- stakeholders
- constraints
- current steps
- pain points
- repeatability, judgment, and sensitivity ratings

## Sample Output

The generated report is written to [`examples/sample-audit.md`](examples/sample-audit.md).

A typical recommendation looks like:

```text
Normalize and segment feedback:
Automate or augment first.
Pattern: Structured extraction and normalization.
Human review: Reviewer checks redaction and source handling.
```

## Use Cases

- AI Success discovery workshop
- enterprise AI adoption planning
- HR, operations, finance, or support workflow analysis
- pre-pilot use-case prioritization
- human-in-the-loop design review
- internal enablement and change-management planning

## Repository Structure

```text
.
├── data/
│   └── sample-workflows.json
├── docs/
│   ├── methodology.md
│   └── research-notes.md
├── examples/
│   ├── sample-audit.json
│   └── sample-audit.md
├── schemas/
│   └── workflow.schema.json
├── scripts/
│   └── check-public-safety.js
├── src/
│   ├── audit.js
│   └── index.js
└── tests/
    └── audit.test.js
```

## Scoring Model

The scoring model is an adoption triage model. Each workflow step is scored using:

- repeatability
- human judgment
- data sensitivity
- time spent
- pain points

The score is intentionally transparent. It is not a financial model and should not be treated as a production readiness assessment. It is a structured way to begin pilot scoping and stakeholder alignment.

Read more in [`docs/methodology.md`](docs/methodology.md) and [`docs/research-notes.md`](docs/research-notes.md).

## Public Safety Note

If you adapt this for real enterprise work, keep the public artifact method-focused:

- use synthetic examples
- remove company and employee details
- avoid sensitive baselines
- publish frameworks, not internal facts

## Roadmap

- Add CSV import for workshop outputs
- Add stakeholder workshop template
- Add enterprise readiness checklist for security, privacy, and operating model fit
- Add OpenAI API-assisted workflow summarization using synthetic examples only
- Add configurable scoring weights
- Add a value-realization dashboard template
