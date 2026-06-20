# Contributing

This project welcomes improvements that make enterprise AI workflow adoption more practical, measurable, and responsible.

## Good Contributions

- Better synthetic workflows
- Clearer scoring rationale
- Safer human-review guardrails
- Stronger eval cases
- Better public-safety checks
- Korean or APAC enterprise examples that remain synthetic
- Templates for discovery, pilot charters, and value-realization reviews

## Boundaries

Do not contribute:

- real company data
- real employee or customer records
- private chats or emails
- secrets or credentials
- examples that encourage person replication or employment-decision automation

## Local Checks

```bash
npm install
npm test
npm run audit
npm run audit:json
npm run check:public
```

Generated examples should remain deterministic so reviewers can inspect meaningful changes.
