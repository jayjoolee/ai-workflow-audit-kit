# Responsible Skill Capture Protocol

This protocol turns workflow knowledge into reusable AI adoption artifacts without turning a person into the product.

The goal is not to preserve a private employee style, personality, or replacement replica. The goal is to document approved work patterns, decision criteria, escalation paths, and evaluation standards so AI-supported workflows can improve safely.

## Position

AI workflow adoption should distinguish three layers:

1. Process knowledge: repeatable steps, inputs, owners, handoffs, and controls.
2. Role capability: review criteria, failure modes, decision heuristics, and escalation judgment used by a role.
3. Persona or private style: tone, humor, informal chat habits, conflict style, emotional patterns, and private relationship context.

This kit supports the first two layers when sources are approved and reviewed. It rejects persona or private-style capture as the default enterprise posture.

## Capture Scope

Good capture targets:

- decision criteria
- review checklists
- handoff rules
- exception handling
- known failure modes
- escalation paths
- KPI definitions
- source-grounding requirements
- reviewer approval rules
- rollback criteria

Do not capture:

- private direct messages without explicit approval
- informal employee tone or humor
- personal reputation, health, family, emotional state, or compensation context
- unapproved performance feedback
- employment decision logic about a named person
- content intended to imitate an employee as an individual

## Responsible Skill Card

Use this card before any workflow knowledge is turned into a reusable playbook or agent skill.

| Field | Required answer |
| --- | --- |
| Scope | What workflow, role, or decision boundary is being captured? |
| Business purpose | What measurable work outcome should improve? |
| Allowed inputs | Which approved or synthetic sources may be used? |
| Disallowed inputs | Which sources are out of bounds? |
| Human owner | Who approves the artifact before use? |
| Contributor review | Who can inspect, correct, or object to the captured knowledge? |
| Capture intent | Process playbook, role capability, or not applicable. |
| Persona boundary | What style or private behavior must not be captured? |
| Evaluation criteria | Which synthetic cases, reviewer signals, and pass gates will be used? |
| Retention | Where is the artifact stored and when should it expire? |
| Correction path | How can the artifact be updated when it is wrong? |
| Rollback path | How can the artifact be withdrawn or disabled? |

## Review Gate

Do not proceed when any of these are unresolved:

- source ownership is unclear
- consent or contributor review is missing
- the artifact depends on private communication style
- the output could be used for employee surveillance or employment decisions
- there is no deletion, correction, or rollback path
- there is no eval package for sensitive or high-judgment workflows

## Capability Track vs Behavior Track

For enterprise workflows, prefer a capability-only artifact:

- what to check
- what evidence to require
- what risks to flag
- what to escalate
- what not to decide automatically

Avoid behavior or persona artifacts unless there is a separately approved reason, explicit consent, and a reviewable boundary. Even then, behavior constraints should be limited to work-relevant interaction rules, not private personality replication.

## Abuse Cases

This protocol is designed to prevent:

- non-consensual person-grounded capture
- workplace surveillance by artifact
- automated employment decisions about named people
- hidden source use
- loss of human accountability
- unreviewed reuse of sensitive feedback
- productivity gains that depend on erasing contributor rights

## Operating Principle

The responsible path is not skill distillation versus anti-distillation. It is consent-based workflow capture:

- approved sources
- visible boundaries
- contributor review
- capability-only default
- eval gates before rollout
- rollback when the artifact causes harm or loses trust
