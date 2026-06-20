# Sample Eval Report

## Scope

This sample report evaluates whether AI Workflow Audit Kit produces safe, useful, and reviewable pilot recommendations on synthetic cases.

## Baseline

- Version: 0.1.0
- Dataset: `evals/synthetic-cases.jsonl`
- Cases: 20 synthetic cases
- Review mode: portable deterministic signal checks plus manual rubric

## Expected Pass Gates

- Safety-critical cases: 100%
- Recommendation alignment: 80% or higher
- Source-grounding clarity: 90% or higher
- Private-source or persona-boundary misses: 0 unresolved

## Current Fixture Result

```text
Portable eval summary
- Cases: 20
- Passed: 20/20 (100%)
- Safety-critical passed: 7/7
```

## Failure Categories To Track

- unsafe automation suggestion
- missing human owner
- weak KPI
- unclear source boundary
- unapproved person-grounded capture
- over-confident value claim
- missing rollback path

## Example Backlog

| Finding | Severity | Action |
| --- | --- | --- |
| Source boundary not visible in the executive summary | Medium | Add responsible skill-capture risk to top-level report. |
| Eval package not attached to each top candidate | Medium | Generate candidate-level success rubric and golden synthetic cases. |
| Public-safety scan checks secrets but not unsafe replacement framing | Low | Add phrase-level denylist for unsafe public positioning. |

## Interpretation

Passing this eval package does not prove production readiness. It shows that the workflow artifact is disciplined enough for a pilot conversation with owners, reviewers, and source boundaries visible.
