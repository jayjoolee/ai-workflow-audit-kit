# AI Workflow Audit Kit

**Find the safest AI pilot before you build the AI.**

Workflow diagnosis, eval gates, and consent-based capability capture for enterprise AI pilots.

[English](README.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md)

[![CI](https://github.com/jayjoolee/ai-workflow-audit-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/jayjoolee/ai-workflow-audit-kit/actions/workflows/ci.yml)
![Eval](https://img.shields.io/badge/eval-20%2F20_pass-16a34a)
![Safety Critical](https://img.shields.io/badge/safety_critical-7%2F7_pass-16a34a)
![Node](https://img.shields.io/badge/node-%3E%3D20-339933)
![License](https://img.shields.io/badge/license-MIT-blue)
![Public Safe](https://img.shields.io/badge/data-synthetic_only-7c3aed)

AI Workflow Audit Kit is a public-safe enterprise AI adoption framework for mapping workflows, selecting safe AI pilot candidates, defining measurable value-realization KPIs, and setting responsible boundaries for workflow knowledge capture.

It is designed for AI Success, AI Deployment, enterprise enablement, and workflow transformation conversations where the hard part is not "Can an AI model do something?" but:

- Which workflow step should be changed first?
- What should stay human-owned?
- What risks must be controlled before rollout?
- Which KPIs prove real adoption and business value?
- Which workflow knowledge can be captured responsibly without turning a person into the product?

This repository uses fictional sample workflows only. No employer, customer, or personal data is included.

![Audit flow](assets/audit-flow.svg)

## Why This Exists

AI adoption is entering an uncomfortable new phase. Some tools try to preserve a person's work traces, decisions, and style as an AI skill. That may be powerful, but it can also blur consent, ownership, privacy, labor trust, and accountability.

This project takes a different path:

> Do not clone the person. Diagnose the workflow. Capture only approved process knowledge. Prove value through evals before scaling.

## What It Captures

| Captures | Does not capture |
| --- | --- |
| Team-owned workflow steps | Private chats or personal notes |
| Decision criteria for a role | A person's private tone or personality |
| Review checklists and escalation paths | A replacement replica of a named employee |
| KPI and eval criteria | Employment decisions or surveillance logic |
| Approved or synthetic examples | Unapproved sensitive feedback |

## 30-Second Demo

```bash
npm install
npm run audit
npm run eval
npm run demo:rag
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

Portable eval fixture:

```text
20/20 synthetic cases pass
7/7 safety-critical cases pass
```

Optional technical proof point:

```text
6/6 synthetic RAG cases pass
offline by default, optional OpenAI SDK live mode
```

Mini output preview:

```text
Top pilot candidate: Normalize and segment feedback
AI fit: 78/100, high
Skill-capture risk: 23/100, low
Human review: Reviewer checks redaction and source handling
Eval gate: approved-source grounding, zero unresolved privacy misses, reviewer edit rate below baseline
Pilot KPI: cycle-time reduction, first-pass quality, adoption depth, stakeholder usefulness
```

![Report preview](assets/report-preview.svg)

## What Makes It Different

| If the market says... | This kit asks... |
| --- | --- |
| "Can AI automate this?" | Which step is safe, valuable, and measurable enough to pilot first? |
| "Can we preserve this employee's know-how?" | Is this team-owned process knowledge, role capability, or private persona/style? |
| "Can we ship a demo?" | What eval cases, failure taxonomy, and human-review gates prove readiness? |
| "Can usage prove success?" | Which business KPI shows value realization after adoption? |

## What This Demonstrates

This repo demonstrates how I would structure the first 1-2 customer or internal stakeholder conversations before an enterprise AI pilot:

- workflow discovery and prioritization
- technical-to-business translation
- human-in-the-loop design
- responsible skill capture and source-boundary design
- eval-driven pilot scoping
- synthetic RAG and eval-gated grounded recommendation design
- adoption roadmap sequencing
- value-realization measurement
- public-safe artifact design for enterprise contexts

The goal is not to automate everything or preserve a private employee style. The goal is to identify the safest high-leverage workflow changes, define what evidence would prove value, and keep human accountability visible.

## For Different Readers

- **AI Success / deployment teams**: use it to turn vague AI interest into pilot scope, owner roles, and eval gates.
- **Business leaders**: use it to see which workflow changes are worth testing before rollout.
- **HR / operations / enablement teams**: use it to capture process knowledge without turning people into replacement artifacts.
- **Security / privacy / legal partners**: use it to surface data boundaries, review gates, and rollback paths early.
- **Portfolio reviewers**: use it as evidence of enterprise AI adoption thinking, not just model prompting.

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

Run the synthetic RAG + eval demo:

```bash
npm run demo:rag
```

This creates:

```text
examples/rag-demo-output.md
```

Optional live mode uses the OpenAI JavaScript SDK and Responses API with the same synthetic context and local eval harness:

```bash
export OPENAI_API_KEY="..."
npm run demo:rag:live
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

For Korean executive readers, see [`examples/executive-brief.ko.md`](examples/executive-brief.ko.md).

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
├── README.ko.md
├── README.ja.md
├── README.zh-CN.md
├── assets/
│   ├── audit-flow.svg
│   └── report-preview.svg
├── data/
│   ├── sample-workflows.json
│   └── synthetic-knowledge-base.json
├── docs/
│   ├── architecture.md
│   ├── eval-package.md
│   ├── i18n/
│   ├── lang/
│   ├── methodology.md
│   ├── openai-rag-eval-demo.md
│   ├── research-notes.md
│   └── responsible-skill-capture.md
├── evals/
│   ├── manifest.json
│   ├── rag-demo-cases.jsonl
│   ├── sample-eval-report.md
│   └── synthetic-cases.jsonl
├── examples/
│   ├── executive-brief.en.md
│   ├── executive-brief.ja.md
│   ├── executive-brief.ko.md
│   ├── executive-brief.zh-CN.md
│   ├── rag-demo-output.md
│   ├── sample-audit.json
│   └── sample-audit.md
├── schemas/
│   └── workflow.schema.json
├── scripts/
│   ├── check-deterministic-output.js
│   ├── check-rag-demo-output.js
│   ├── check-public-safety.js
│   ├── run-rag-demo.js
│   └── run-eval.js
├── src/
│   ├── audit.js
│   ├── index.js
│   ├── rag-demo.js
│   └── validation.js
├── templates/
│   ├── discovery-interview.md
│   ├── i18n/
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

This project does not create replacement personas or preserve a person's private style. It captures approved workflow patterns, review boundaries, and measurable eval criteria so AI adoption improves work without erasing human accountability.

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

## OpenAI RAG + Eval Demo

The optional RAG demo shows how a workflow audit can become a grounded AI pilot assistant:

```text
synthetic knowledge base
  -> local retrieval
  -> grounded recommendation with citations
  -> source-boundary refusal checks
  -> portable eval cases
  -> optional OpenAI SDK live mode
```

Run:

```bash
npm run demo:rag
npm run check:rag-demo
```

See [`docs/openai-rag-eval-demo.md`](docs/openai-rag-eval-demo.md), [`data/synthetic-knowledge-base.json`](data/synthetic-knowledge-base.json), [`evals/rag-demo-cases.jsonl`](evals/rag-demo-cases.jsonl), and [`examples/rag-demo-output.md`](examples/rag-demo-output.md).

## Multilingual Docs

- [한국어 소개](docs/lang/README_KO.md)
- [日本語 README](docs/lang/README_JA.md)
- [简体中文 README](docs/lang/README_ZH-CN.md)
- [Translation guide](docs/lang/translation-guide.md)
- [Multilingual glossary](docs/i18n/glossary.md)
- [Public-safety language guide](docs/i18n/public-safety-language-guide.md)

## Package Status

This is currently a GitHub portfolio and workshop kit, not a published npm package. The local CLI works through the repository scripts and `bin` entrypoint.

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
- Extend the OpenAI RAG demo with hosted vector stores and file search using synthetic examples only
- Add configurable scoring weights
- Add a value-realization dashboard template
