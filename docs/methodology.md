# Methodology

AI Workflow Audit Kit turns an enterprise workflow into five practical artifacts:

1. A workflow map
2. Safe, sequenced AI pilot candidates
3. Risk and guardrail recommendations
4. Responsible skill-capture boundaries
5. Contextual eval package
6. KPI recommendations for value realization
7. Adoption roadmap

The kit does not claim to estimate AI value with precision. Its job is to make the first customer or internal stakeholder conversation concrete enough to move from "AI ideas" to a pilot scope with human-review boundaries and measurable outcomes.

## Design Principles

- Map the workflow before proposing the tool.
- Separate automation potential from accountability boundaries.
- Treat data sensitivity and human judgment as first-class design inputs.
- Define evidence to collect before scaling a pilot.
- Capture team-owned process knowledge without preserving private employee style.
- Attach eval criteria to pilot candidates before expansion.
- Use synthetic public examples and keep real enterprise facts private.

## Scoring Dimensions

Each workflow step is rated on a 1-5 scale:

- `repeatability`: How often the step follows a similar pattern
- `human_judgment`: How much contextual judgment or accountability is required
- `data_sensitivity`: How sensitive the input and output data are
- `time_hours`: Current manual effort
- `pain_points`: Qualitative friction points

Higher repeatability and current effort increase AI fit. Higher human judgment and sensitivity lower the automation recommendation and increase the need for human review.

The scoring model is transparent by design:

| Component | Max points | Why it matters |
| --- | ---: | --- |
| Repeatability | 30 | AI support is easier to pilot when work follows a stable pattern. |
| Low judgment load | 25 | Lower judgment steps are safer candidates for automation or augmentation. |
| Low sensitivity | 20 | Lower sensitivity reduces privacy and governance friction. |
| Effort | 15 | Time-consuming steps create clearer value-realization opportunities. |
| Pain points | 10 | Friction indicates where adoption support may matter. |

## Recommendation Levels

- `high`: Automate or augment first
- `medium`: Prototype with human review
- `low`: Keep human-led; use AI only as support

The scoring is a conversation starter, not a substitute for discovery, security review, or production readiness checks.

## Guardrail Philosophy

The kit assumes enterprise AI work should separate:

- observed facts from interpretation
- drafts from approved outputs
- usage metrics from business value
- automation opportunities from accountability boundaries

This is why every recommendation includes human-review guidance and value-realization metrics.

The risk language loosely maps to the spirit of NIST AI RMF: map context, measure risks and performance, manage guardrails, and keep governance visible across the workflow.

## NIST AI RMF Crosswalk

This kit is aligned with selected concepts from NIST AI RMF. It is not a compliance assessment, certification tool, or complete RMF implementation.

| NIST AI RMF function | How this kit loosely maps to it |
| --- | --- |
| Govern | Stakeholders, owners, public-safety rules, and accountable human-review points are made visible. |
| Map | Current workflow steps, inputs, tools, constraints, handoffs, and pain points are documented before recommending AI. |
| Measure | Pilot evaluation metrics and value-realization KPIs are generated before scaling. |
| Manage | Risks, guardrails, adoption roadmap, escalation paths, and rollback criteria are included in the output. |

The crosswalk is meant to make the conversation more disciplined. It should not be used as evidence of regulatory compliance.

## Human-In-The-Loop Levels

Human review reduces risk only when reviewers have clear criteria, authority, time, and escalation paths. This kit uses three practical review levels:

| Review level | When it appears | Human function |
| --- | --- | --- |
| Spot check | Low-sensitivity, lower-judgment steps | Check output quality before reuse. |
| Named owner approval | Medium-judgment or moderately sensitive steps | Approve interpretation, recommendation, and next action. |
| Mandatory senior review | High-judgment or high-sensitivity steps | Decide whether the output can leave the team and define escalation if it cannot. |

The review level is not a guarantee of safety. It is a prompt to design the operating model before automating the work.

## Responsible Skill Capture

As AI agents become better at reusing work traces, workflow audit should ask not only "Can this step be automated?" but also "Whose knowledge is being captured, under what rights and review model?"

This kit separates:

- `process_playbook`: repeatable team-owned workflow steps
- `role_capability`: review criteria, decision heuristics, and escalation patterns tied to a role
- `persona_or_style`: private tone, informal chat habits, and identity-like behavior
- `not_applicable`: no reusable skill capture planned

The default enterprise posture is to capture process and role capability only. Persona or private-style capture should be blocked unless there is a separate, explicit, reviewed, and lawful basis. Even then, the artifact should remain inspectable, correctable, and removable.

The skill-capture risk score considers:

- capture intent
- consent status
- source boundary
- ownership model
- deletion or rollback path
- attribution model
- persona-style risk
- judgment and sensitivity of the workflow step

This is not a labor-law assessment. It is a practical operating-model gate that keeps workflow transformation from quietly becoming unapproved person-grounded capture.

## Evaluation Philosophy

Generated recommendations should be treated as hypotheses. Before scaling any AI-supported workflow, collect evidence such as:

- cycle-time change
- reviewer edit rate
- factual error or correction rate
- adoption depth and repeat usage
- human-review compliance
- stakeholder usefulness

This mirrors the practical eval loop of specifying what good means, measuring against realistic conditions, and improving from observed errors.

Model benchmark performance does not prove workflow value. Pilot evaluation should be task-specific, context-specific, and tied to a business baseline.

Each top candidate receives a contextual eval package with synthetic golden cases, failure taxonomy, review signals, and a pass/fail gate. The intent is to make the pilot reviewable before implementation details become expensive to change.

## Public Portfolio Safety

This repository uses synthetic workflows only. For real client or employer work:

- remove company names, employee names, and sensitive operating details
- use synthetic or approved sample data
- keep confidential baselines out of public repositories
- publish reusable methods, not internal facts

## Research Notes

See [`research-notes.md`](research-notes.md) for the sources that informed this methodology.

For implementation templates, see [`responsible-skill-capture.md`](responsible-skill-capture.md) and [`eval-package.md`](eval-package.md).
