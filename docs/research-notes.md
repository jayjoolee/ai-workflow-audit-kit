# Research Notes

This project is not a research paper. It is a practical portfolio artifact. The methodology is intentionally simple, but it is shaped by a few credible patterns in enterprise AI adoption, AI risk management, and human-in-the-loop evaluation.

## Sources That Inform The Kit

### NIST AI Risk Management Framework

NIST's AI Risk Management Framework and Generative AI Profile emphasize risk management across the AI lifecycle and help organizations incorporate trustworthiness considerations into AI design, development, use, and evaluation.

How this repo reflects it:

- workflow context is mapped before recommending automation
- data sensitivity and human judgment are explicit scoring dimensions
- risk guardrails are generated alongside pilot candidates
- public examples use synthetic data only

References:

- NIST AI RMF: https://www.nist.gov/itl/ai-risk-management-framework
- NIST AI RMF Playbook: https://airc.nist.gov/airmf-resources/playbook/
- NIST Generative AI Profile: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence

### OpenAI Evals: Specify, Measure, Improve

OpenAI describes evals as a way to turn business objectives into more consistent AI outcomes through a loop of specifying what good means, measuring against realistic conditions, and improving based on errors.

How this repo reflects it:

- each workflow starts with a business goal and baseline
- recommendations include evidence to collect during pilots
- KPI recommendations separate activity from business value
- human review is part of the evaluation path, not an afterthought

Reference:

- OpenAI, "How evals drive the next chapter in AI for businesses": https://openai.com/index/evals-drive-next-chapter-of-ai/
- OpenAI, "Evaluation best practices": https://developers.openai.com/api/docs/guides/evaluation-best-practices
- OpenAI, "Working with evals": https://developers.openai.com/api/docs/guides/evals

### McKinsey State Of AI 2025

McKinsey's 2025 survey highlights a gap between broad AI use and scaled enterprise impact. It specifically points to workflow redesign, leadership ownership, human validation processes, and KPI tracking as practices associated with higher value.

How this repo reflects it:

- the primary artifact is a workflow map, not a model demo
- output includes adoption roadmap and stakeholder alignment
- KPIs are recommended before scaling
- high-judgment steps keep named human ownership

Reference:

- McKinsey, "The State of AI: Global Survey 2025": https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai

### Robust Agentic Workflows

Recent agentic-workflow research argues that reliable agent systems need more than ad hoc generation. They need requirements, design, testing, staged deployment, monitoring, and reusable workflow patterns.

How this repo reflects it:

- workflow steps are decomposed before AI intervention is proposed
- recommendations distinguish pilot, validate, expand, and institutionalize phases
- generated reports emphasize guardrails and evidence collection

References:

- "Engineering Robustness into Personal Agents with the AI Workflow Store": https://arxiv.org/html/2605.10907v2
- "Orchestrating Human-AI Teams: The Manager Agent as a Unifying Research Challenge": https://arxiv.org/html/2510.02557v1

### Human-In-The-Loop Evaluation

Human-in-the-loop AI research highlights that AI collaboration should be evaluated at the step level, including task performance, error reduction, learning outcomes, and user experience.

How this repo reflects it:

- each step receives its own AI-fit score
- high-sensitivity and high-judgment steps trigger stricter review
- evidence recommendations include error rate, reviewer edits, confidence, and adoption depth

Reference:

- Microsoft, "Guidelines for Human-AI Interaction": https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/
- Google PAIR Guidebook: https://pair.withgoogle.com/guidebook/
- "Towards Effective Human-in-the-Loop Assistive AI Agents": https://arxiv.org/html/2507.18374v1

### Person-Grounded Skill Distillation And Responsible Capture

Recent person-grounded skill work shows that human traces can be converted into inspectable, versioned AI skill artifacts. The important enterprise lesson is not "copy the person." It is that reusable AI capabilities need explicit source boundaries, correction paths, lifecycle state, and governance controls.

How this repo reflects it:

- workflow knowledge capture is scored separately from AI fit
- capability and persona capture are treated as different risk categories
- default recommendations favor process and role playbooks over private-style capture
- eval packages include private-source and person-grounding failure modes
- public examples remain synthetic and method-focused

References:

- "COLLEAGUE.SKILL: Automated AI Skill Generation via Expert Knowledge Distillation": https://arxiv.org/html/2605.31264v1
- colleague.skill repository: https://github.com/titanwings/colleague-skill
- anti-distill example: https://github.com/leilei926524-tech/anti-distill/blob/master/prompts/diluter_general.md

### Security And Governance Orientation

Production enterprise AI work must account for risks that are not visible in a simple workflow score, including prompt injection, sensitive-information disclosure, third-party tool risk, unclear accountability, and insecure operational boundaries.

How this repo reflects it:

- the public-safety scanner checks for obvious secrets and employer-specific leakage before publishing
- generated risks include privacy, factuality, tool risk, over-automation, and unclear accountability
- the roadmap includes rollback criteria and escalation paths

References:

- OWASP Top 10 for LLM Applications: https://owasp.org/www-project-top-10-for-large-language-model-applications/
- OECD AI Principles: https://www.oecd.org/en/topics/sub-issues/ai-principles.html

## Deliberate Limitations

- The scoring model is a triage heuristic, not an ROI model.
- The generated KPIs are recommendations, not measured impact.
- No model calls are made in the current version.
- Production AI deployment would still require security, privacy, legal, and technical review.
