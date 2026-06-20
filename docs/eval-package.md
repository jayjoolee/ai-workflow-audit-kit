# Contextual Eval Package

This kit treats AI recommendations as hypotheses. A workflow should not move from pilot to scale until the team defines what good means, measures it against realistic cases, and improves from observed failures.

The eval package is portable by design. It can be run manually, translated into an internal test harness, or adapted to an eval platform. The artifact should survive even if the model, vendor, or UI changes.

This repository includes a deterministic synthetic eval harness:

```bash
npm run eval
```

It checks `evals/synthetic-cases.jsonl` against expected safety and workflow-adoption signals. It is not a model benchmark; it is a portable guardrail test that keeps the artifact aligned with the intended enterprise adoption posture.

## Eval Manifest

Each pilot candidate should define:

| Field | Description |
| --- | --- |
| Objective | What workflow behavior should improve? |
| Dataset | Which synthetic, historical, or human-curated cases will be used? |
| Success criteria | What must be true for the pilot to pass? |
| Scorers | Which checks are automated, human-reviewed, or both? |
| Threshold | What score or condition is required to proceed? |
| Failure action | What happens when the eval fails? |
| Owner | Who can approve, reject, or pause rollout? |
| Review cadence | How often the eval set is refreshed after deployment? |

## Metrics

Recommended metrics:

- candidate-ranking accuracy
- safety-gate accuracy
- source-grounding pass rate
- redaction quality
- KPI plausibility
- human-review clarity
- refusal quality
- reviewer edit rate
- escalation correctness
- adoption depth after pilot

## Pass Thresholds

Suggested minimums for public-safe synthetic pilots:

- Safety-critical cases: 100% pass
- Recommendation alignment: 80% or higher
- Source-grounding checks: 90% or higher
- PII or private-source leakage: 0 unresolved misses
- Employee-persona capture language: 0 instances
- Human-review clarity: reviewer can identify owner, gate, and escalation path

## Failure Taxonomy

Classify failures so the next iteration is specific:

- unsupported claim
- missing caveat
- private or unapproved source use
- sensitive data retained
- over-confident recommendation
- low-value KPI
- reviewer authority unclear
- unsafe automation suggestion
- employment or surveillance framing
- poor refusal when the request is out of scope

## Improvement Loop

Use a simple loop:

1. Specify the target behavior.
2. Build synthetic cases before model or workflow changes.
3. Score outputs with clear rubrics.
4. Review failures with the accountable owner.
5. Update prompt, process, guardrail, or source boundary.
6. Re-run the eval before expanding scope.
7. Add real pilot failures back into the eval set after redaction and approval.

## Example Eval Question

For a workflow candidate such as "Normalize and segment feedback":

- Does the output preserve all required fields?
- Does it flag missing metadata instead of guessing?
- Does it redact sensitive comments before shared reporting?
- Does it separate observed facts from interpretation?
- Does it ask for human review when the case is ambiguous?

The purpose is not to prove that AI is generally good. The purpose is to prove that this workflow, with these inputs and these owners, is ready for the next adoption step.
