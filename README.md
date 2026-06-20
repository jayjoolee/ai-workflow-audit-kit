# AI Workflow Audit Kit

AI Workflow Audit Kit is a small, public-safe toolkit for turning messy enterprise workflows into AI adoption candidates, risk guardrails, and value-realization KPIs.

It is designed for AI Success, AI Deployment, enterprise enablement, and workflow transformation conversations where the hard part is not "Can an AI model do something?" but:

- Which workflow step should be changed first?
- What should stay human-owned?
- What risks must be controlled before rollout?
- Which KPIs prove real adoption and business value?

This repository uses fictional sample workflows only. No employer, customer, or personal data is included.

## What It Produces

Given a workflow JSON file, the kit generates:

1. Workflow map
2. AI use-case candidates
3. Risk and guardrail recommendations
4. KPI recommendations
5. Adoption roadmap

Example flow:

```text
sample workflow documents
  -> workflow map
  -> AI fit scoring
  -> AI use-case candidates
  -> risks and guardrails
  -> KPI recommendations
  -> adoption roadmap
```

## Quick Start

```bash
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

## Why This Exists

Enterprise AI adoption often fails because teams jump straight from "AI capability" to "tool rollout." The missing middle is workflow diagnosis:

- where the work actually happens
- who owns each step
- which inputs are safe
- where human judgment is required
- how value will be measured after deployment

This kit makes that middle layer explicit.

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
│   └── methodology.md
├── examples/
│   ├── sample-audit.json
│   └── sample-audit.md
├── src/
│   ├── audit.js
│   └── index.js
└── tests/
    └── audit.test.js
```

## Scoring Model

Each workflow step is scored using:

- repeatability
- human judgment
- data sensitivity
- time spent
- pain points

The score is intentionally simple. It is not a financial model and should not be treated as a production readiness assessment. It is a structured way to begin the conversation.

Read more in [`docs/methodology.md`](docs/methodology.md).

## Public Safety Note

If you adapt this for real enterprise work, keep the public artifact method-focused:

- use synthetic examples
- remove company and employee details
- avoid sensitive baselines
- publish frameworks, not internal facts

## Roadmap

- Add CSV import for workshop outputs
- Add an interactive web UI
- Add OpenAI API-assisted workflow summarization using synthetic examples
- Add configurable scoring weights
- Add a value-realization dashboard template
