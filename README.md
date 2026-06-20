# AI Workflow Audit Kit

AI Workflow Audit Kit is a public-safe enterprise AI adoption framework for mapping workflows, selecting safe AI pilot candidates, defining measurable value-realization KPIs, and setting responsible boundaries for workflow knowledge capture.

It is designed for AI Success, AI Deployment, enterprise enablement, and workflow transformation conversations where the hard part is not "Can an AI model do something?" but:

- Which workflow step should be changed first?
- What should stay human-owned?
- What risks must be controlled before rollout?
- Which KPIs prove real adoption and business value?
- Which workflow knowledge can be captured responsibly without turning a person into the product?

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
- responsible skill-capture boundaries
- pilot evaluation plan
- contextual eval package
- value-realization KPIs
- adoption roadmap

## What This Demonstrates

This repo demonstrates how I would structure the first 1-2 customer or internal stakeholder conversations before an enterprise AI pilot:

- workflow discovery and prioritization
- technical-to-business translation
- human-in-the-loop design
- responsible skill capture and source-boundary design
- eval-driven pilot scoping
- adoption roadmap sequencing
- value-realization measurement
- public-safe artifact design for enterprise contexts

The goal is not to automate everything or preserve a private employee style. The goal is to identify the safest high-leverage workflow changes, define what evidence would prove value, and keep human accountability visible.

## Relevance To AI Success Work

This kit is shaped for AI Success and enterprise deployment conversations:

- discovery: map the current workflow before proposing tools
- safe deployment: separate AI fit, human review, and source boundaries
- evals: define synthetic cases, failure taxonomies, and pass/fail gates before expansion
- value realization: connect pilots to cycle time, quality, adoption depth, and usefulness
- Korean/APAC enterprise context: include a short Korean executive brief and synthetic examples only

## Why This Matters For Enterprise AI Adoption

Enterprise AI adoption often fails because teams jump straight from "AI capability" to "tool rollout." The missing middle is workflow diagnosis:

- where the work actually happens
- who owns each step
- which inputs are safe
- where human judgment is required
- how value will be measured after deployment
- how approved work knowledge can be reused without unapproved person-grounded capture

This kit makes that middle layer explicit.

## What It Produces

Given a workflow JSON file, the kit generates:

1. Workflow map
2. Safe, sequenced AI pilot candidates
3. Risk and guardrail recommendations
4. Responsible Skill Capture Protocol
5. Pilot evaluation plan
6. Contextual eval package
7. KPI recommendations
8. Adoption roadmap

Example flow:

```text
sample workflow documents
  -> workflow map
  -> AI fit scoring
  -> safe AI pilot candidates
  -> responsible skill-capture boundary
  -> risks and guardrails
  -> contextual eval package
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

Run the portable synthetic eval:

```bash
npm run eval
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
- responsible skill-capture metadata for consent, source boundary, ownership, rollback, and persona-style risk

## Sample Output

The generated report is written to [`examples/sample-audit.md`](examples/sample-audit.md).

A typical recommendation looks like:

```text
Normalize and segment feedback:
Automate or augment first.
Pattern: Structured extraction and normalization.
Human review: Reviewer checks redaction and source handling.
Skill capture: Safe to document as a team process or role playbook with approved or synthetic sources.
```

For Korean executive readers, see [`examples/korean-executive-brief.md`](examples/korean-executive-brief.md).

## Use Cases

- AI Success discovery workshop
- enterprise AI adoption planning
- HR, operations, finance, or support workflow analysis
- pre-pilot use-case prioritization
- human-in-the-loop design review
- responsible workflow knowledge capture
- eval-gated pilot expansion
- internal enablement and change-management planning

## Repository Structure

```text
.
├── data/
│   └── sample-workflows.json
├── docs/
│   ├── architecture.md
│   ├── eval-package.md
│   ├── methodology.md
│   ├── research-notes.md
│   └── responsible-skill-capture.md
├── evals/
│   ├── manifest.json
│   ├── sample-eval-report.md
│   └── synthetic-cases.jsonl
├── examples/
│   ├── korean-executive-brief.md
│   ├── sample-audit.json
│   └── sample-audit.md
├── schemas/
│   └── workflow.schema.json
├── scripts/
│   ├── check-deterministic-output.js
│   ├── check-public-safety.js
│   └── run-eval.js
├── src/
│   ├── audit.js
│   ├── index.js
│   └── validation.js
├── templates/
│   ├── discovery-interview.md
│   ├── pilot-charter.md
│   └── responsible-skill-card.md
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

## Responsible Skill Capture

This project does not create digital employees or preserve a person's private style for replacement. It captures approved workflow patterns, review boundaries, and measurable eval criteria so AI adoption improves work without erasing human accountability.

Read the protocol in [`docs/responsible-skill-capture.md`](docs/responsible-skill-capture.md), and use [`templates/responsible-skill-card.md`](templates/responsible-skill-card.md) before turning any workflow knowledge into a reusable playbook or agent skill.

## Eval Package

Each top candidate receives a contextual eval package with:

- objective
- pass/fail gate
- success rubric
- golden synthetic cases
- failure taxonomy
- review signals

See [`docs/eval-package.md`](docs/eval-package.md), [`evals/manifest.json`](evals/manifest.json), and [`evals/synthetic-cases.jsonl`](evals/synthetic-cases.jsonl).

Run:

```bash
npm run eval
```

Current synthetic eval fixture:

```text
20/20 cases pass
7/7 safety-critical cases pass
```

## Public Safety Note

If you adapt this for real enterprise work, keep the public artifact method-focused:

- use synthetic examples
- remove company and employee details
- avoid sensitive baselines
- publish frameworks, not internal facts

## Roadmap

- Add CSV import for workshop outputs
- Add industry packs for manufacturing, finance, game/platform operations, and HR enablement
- Add enterprise readiness checklist for security, privacy, responsible skill capture, and operating model fit
- Add OpenAI API-assisted workflow summarization using synthetic examples only
- Add configurable scoring weights
- Add a value-realization dashboard template
