# Methodology

AI Workflow Audit Kit turns an enterprise workflow into four practical artifacts:

1. A workflow map
2. AI use-case candidates
3. Risk and guardrail recommendations
4. KPI recommendations for value realization

The kit is intentionally lightweight. It does not claim to estimate AI value with precision. Its job is to make the first customer or internal stakeholder conversation concrete enough to move from "AI ideas" to an adoption roadmap.

## Scoring Dimensions

Each workflow step is rated on a 1-5 scale:

- `repeatability`: How often the step follows a similar pattern
- `human_judgment`: How much contextual judgment or accountability is required
- `data_sensitivity`: How sensitive the input and output data are
- `time_hours`: Current manual effort
- `pain_points`: Qualitative friction points

Higher repeatability and current effort increase AI fit. Higher human judgment and sensitivity lower the automation recommendation and increase the need for human review.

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

## Public Portfolio Safety

This repository uses synthetic workflows only. For real client or employer work:

- remove company names, employee names, and sensitive operating details
- use synthetic or approved sample data
- keep confidential baselines out of public repositories
- publish reusable methods, not internal facts
