# Security

This repository is a public-safe portfolio artifact. It must not contain real employer, customer, employee, or personal data.

## Public-Safety Rules

- Use synthetic examples only.
- Do not commit API keys, tokens, secrets, or credentials.
- Do not commit real company names, employee names, customer names, internal baselines, or screenshots.
- Do not include private communication logs or sensitive employee feedback.
- Do not position this kit as a way to reproduce a person or replace a named employee.

## Before Publishing

Run:

```bash
npm test
npm run check:public
```

For local extra terms that should never appear in the public repo, create `.public-safety.local.txt`. This file is ignored by Git.

## Reporting Issues

If you find sensitive data, unsafe positioning, or a source-boundary problem, open a private issue or contact the repository owner directly before public disclosure.
