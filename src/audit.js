import { validateProgram } from "./validation.js";

const SCORE_LABELS = [
  { min: 78, label: "high", recommendation: "Automate or augment first" },
  { min: 58, label: "medium", recommendation: "Prototype with human review" },
  { min: 0, label: "low", recommendation: "Keep human-led; use AI only as support" }
];

const SKILL_CAPTURE_RISK_LABELS = [
  { min: 65, label: "high" },
  { min: 35, label: "medium" },
  { min: 0, label: "low" }
];

const INTENT_RISK = {
  process_playbook: 5,
  role_capability: 10,
  persona_or_style: 30,
  not_applicable: 0
};

const SOURCE_RISK = {
  synthetic_only: 0,
  approved_work_artifacts: 5,
  mixed_or_unclear: 15,
  private_communications: 30
};

const CONSENT_RISK = {
  approved: 0,
  needs_review: 10,
  prohibited: 30,
  not_applicable: 0
};

const OWNERSHIP_RISK = {
  team_owned: 5,
  employee_review_required: 10,
  unclear: 25,
  not_applicable: 0
};

const LIFECYCLE_RISK = {
  defined: 0,
  needs_definition: 10,
  not_applicable: 0
};

const ATTRIBUTION_RISK = {
  team_attribution: 5,
  named_contributor_with_consent: 0,
  undefined: 10,
  not_applicable: 0
};

export function auditWorkflow(workflow) {
  const steps = workflow.current_steps.map((step, index) => auditStep(step, index));
  const candidates = steps
    .filter((step) => step.ai_fit_score >= 58)
    .sort((a, b) => b.ai_fit_score - a.ai_fit_score);

  const risks = buildRisks(workflow, steps);
  const evaluation_plan = buildEvaluationPlan(workflow, candidates, steps);
  const eval_packages = buildEvalPackages(workflow, candidates);
  const responsible_skill_capture = buildResponsibleSkillCapture(workflow, steps);
  const kpis = buildKpis(workflow, candidates);
  const roadmap = buildRoadmap(candidates);

  return {
    id: workflow.id,
    name: workflow.name,
    business_goal: workflow.business_goal,
    baseline: workflow.current_baseline,
    stakeholders: workflow.stakeholders,
    constraints: workflow.constraints,
    workflow_map: steps,
    ai_candidates: candidates,
    risks,
    evaluation_plan,
    eval_packages,
    responsible_skill_capture,
    kpis,
    adoption_roadmap: roadmap
  };
}

export function auditProgram(input, options = {}) {
  validateProgram(input);

  return {
    context: input.context,
    generated_at: options.generatedAt || new Date().toISOString(),
    audits: input.workflows.map(auditWorkflow)
  };
}

export function auditStep(step, index) {
  const repeatability = toScale(step.repeatability);
  const judgment = toScale(step.human_judgment);
  const sensitivity = toScale(step.data_sensitivity);
  const time = Math.max(0, Number(step.time_hours) || 0);

  const score_breakdown = {
    repeatability: Math.round((repeatability / 5) * 30),
    low_judgment: Math.round(((6 - judgment) / 5) * 25),
    low_sensitivity: Math.round(((6 - sensitivity) / 5) * 20),
    effort: Math.round(Math.min(time / 8, 1) * 15),
    pain_points: Math.round(Math.min((step.pain_points || []).length / 3, 1) * 10)
  };

  const score = Object.values(score_breakdown).reduce((sum, value) => sum + value, 0);

  const normalizedScore = Math.max(0, Math.min(100, score));
  const baseLabel = SCORE_LABELS.find((item) => normalizedScore >= item.min);
  const riskTier = suggestRiskTier(judgment, sensitivity);
  const label = applySafetyGate(baseLabel, riskTier);
  const skillCapture = assessSkillCapture(step, judgment, sensitivity);

  return {
    step_number: index + 1,
    name: step.name,
    owner: step.owner,
    frequency: step.frequency,
    inputs: step.inputs,
    tools: step.tools,
    pain_points: step.pain_points,
    time_hours: time,
    repeatability,
    human_judgment: judgment,
    data_sensitivity: sensitivity,
    ai_fit_score: normalizedScore,
    ai_fit_label: label.label,
    score_breakdown,
    recommendation: label.recommendation,
    suggested_ai_pattern: suggestPattern(step, normalizedScore),
    human_review: suggestHumanReview(step),
    risk_tier: riskTier,
    evidence_to_collect: suggestEvidence(step, normalizedScore),
    skill_capture: skillCapture
  };
}

export function renderMarkdown(report) {
  const lines = [];
  lines.push("# AI Workflow Audit Report");
  lines.push("");
  lines.push(`Generated: ${report.generated_at}`);
  lines.push("");
  lines.push("## Context");
  lines.push("");
  lines.push(`- Organization: ${report.context.organization}`);
  lines.push(`- Scope: ${report.context.scope}`);
  lines.push(`- Public-data note: ${report.context.note}`);
  lines.push("");

  for (const audit of report.audits) {
    lines.push(`## ${audit.name}`);
    lines.push("");
    lines.push(`**Business goal:** ${audit.business_goal}`);
    lines.push("");
    lines.push("### Executive Summary");
    lines.push("");
    lines.push(`- **Top pilot candidate:** ${renderTopCandidate(audit.ai_candidates[0])}`);
    lines.push(`- **Second candidate:** ${renderTopCandidate(audit.ai_candidates[1])}`);
    lines.push(`- **Top risks to manage:** ${audit.risks.slice(0, 3).map((risk) => risk.risk).join("; ")}.`);
    lines.push("- **Boundary:** This report is a pilot-scoping artifact, not a production readiness or compliance assessment.");
    lines.push("");
    lines.push("### Baseline");
    lines.push("");
    lines.push("| Metric | Current |");
    lines.push("| --- | ---: |");
    lines.push(`| Cycle time | ${audit.baseline.cycle_time_hours} hours |`);
    lines.push(`| Handoffs | ${audit.baseline.handoffs} |`);
    lines.push(`| Rework rate | ${audit.baseline.rework_rate_percent}% |`);
    lines.push(`| Stakeholder satisfaction | ${audit.baseline.stakeholder_satisfaction}/5 |`);
    lines.push("");

    lines.push("### Workflow Map");
    lines.push("");
    lines.push("| # | Step | Owner | AI fit | Skill capture | Why | Pattern | Human review |");
    lines.push("| ---: | --- | --- | --- | --- | --- | --- | --- |");
    for (const step of audit.workflow_map) {
      lines.push(`| ${step.step_number} | ${escapePipes(step.name)} | ${escapePipes(step.owner)} | ${step.ai_fit_score} (${step.ai_fit_label}) | ${renderSkillCaptureCell(step.skill_capture)} | ${escapePipes(renderScoreRationale(step))} | ${escapePipes(step.suggested_ai_pattern)} | ${escapePipes(step.human_review)} |`);
    }
    lines.push("");

    lines.push("### AI Use-Case Candidates");
    lines.push("");
    if (audit.ai_candidates.length === 0) {
      lines.push("No high-confidence AI candidates. Keep this workflow human-led and revisit after collecting better baselines.");
    } else {
      for (const candidate of audit.ai_candidates) {
        lines.push(`- **${candidate.name}**: ${candidate.recommendation}. Pattern: ${candidate.suggested_ai_pattern}. Evidence to collect: ${candidate.evidence_to_collect}. Skill capture: ${candidate.skill_capture.recommendation}`);
      }
    }
    lines.push("");

    lines.push("### Risks And Guardrails");
    lines.push("");
    for (const risk of audit.risks) {
      lines.push(`- **${risk.risk}**: ${risk.guardrail}`);
    }
    lines.push("");

    lines.push("### Responsible Skill Capture Protocol");
    lines.push("");
    lines.push(`**Default boundary:** ${audit.responsible_skill_capture.default_boundary}`);
    lines.push("");
    lines.push("Allowed sources:");
    for (const source of audit.responsible_skill_capture.allowed_sources) {
      lines.push(`- ${source}`);
    }
    lines.push("");
    lines.push("Disallowed sources:");
    for (const source of audit.responsible_skill_capture.disallowed_sources) {
      lines.push(`- ${source}`);
    }
    lines.push("");
    lines.push("| Step | Capture intent | Risk | Decision | Required controls |");
    lines.push("| --- | --- | --- | --- | --- |");
    for (const decision of audit.responsible_skill_capture.step_decisions) {
      lines.push(`| ${escapePipes(decision.step)} | ${decision.capture_intent} | ${decision.risk_score} (${decision.risk_label}) | ${escapePipes(decision.recommendation)} | ${escapePipes(decision.required_controls.join("; "))} |`);
    }
    lines.push("");

    lines.push("### Pilot Evaluation Plan");
    lines.push("");
    for (const item of audit.evaluation_plan) {
      lines.push(`- **${item.metric}**: ${item.how_to_measure}`);
    }
    lines.push("");

    lines.push("### Contextual Eval Package");
    lines.push("");
    for (const pack of audit.eval_packages) {
      lines.push(`#### ${pack.candidate}`);
      lines.push("");
      lines.push(`- **Objective:** ${pack.objective}`);
      lines.push(`- **Pass/fail gate:** ${pack.pass_fail_gate}`);
      lines.push("- **Success rubric:**");
      for (const item of pack.success_rubric) {
        lines.push(`  - ${item}`);
      }
      lines.push("- **Golden synthetic cases:**");
      for (const item of pack.golden_synthetic_cases) {
        lines.push(`  - ${item}`);
      }
      lines.push("- **Failure taxonomy:**");
      for (const item of pack.failure_taxonomy) {
        lines.push(`  - ${item}`);
      }
      lines.push("- **Review signals:**");
      for (const item of pack.review_signals) {
        lines.push(`  - ${item}`);
      }
      lines.push("");
    }

    lines.push("### KPI Recommendations");
    lines.push("");
    for (const kpi of audit.kpis) {
      lines.push(`- **${kpi.metric}**: ${kpi.definition}`);
    }
    lines.push("");

    lines.push("### Adoption Roadmap");
    lines.push("");
    for (const item of audit.adoption_roadmap) {
      lines.push(`- **${item.phase}**: ${item.action}`);
    }
    lines.push("");
  }

  return `${lines.join("\n")}\n`;
}

function buildRisks(workflow, steps) {
  const highSensitivity = steps.some((step) => step.data_sensitivity >= 4);
  const highJudgment = steps.some((step) => step.human_judgment >= 4);
  const highFit = steps.some((step) => step.ai_fit_score >= 78);
  const risks = [];

  if (highSensitivity) {
    risks.push({
      risk: "Data privacy and sensitive-information exposure",
      guardrail: "Use synthetic or approved data for pilots; redact personal feedback before model processing."
    });
  }

  if (highJudgment) {
    risks.push({
      risk: "Over-automation of judgment and accountability",
      guardrail: "Require named human owners for interpretation, recommendation, and final distribution."
    });
  }

  risks.push({
    risk: "Confabulation or factuality error",
    guardrail: "Require source-grounded review for generated summaries, recommendations, and executive outputs."
  });

  risks.push({
    risk: "Prompt-injection or third-party tool risk",
    guardrail: "Keep initial pilots away from untrusted inputs and tool execution until security review is complete."
  });

  if (highFit) {
    risks.push({
      risk: "Fast prototype without adoption discipline",
      guardrail: "Define baseline, target users, pilot group, support model, and rollback path before rollout."
    });
  }

  if (steps.some((step) => step.skill_capture.risk_label === "high")) {
    risks.push({
      risk: "Person-grounded skill capture without consent or provenance",
      guardrail: "Default to capability-only process playbooks; prohibit persona cloning unless consent, source rights, review, deletion, and rollback are defined."
    });
  }

  risks.push({
    risk: "Activity mistaken for business value",
    guardrail: "Measure cycle time, quality, adoption depth, and decision usefulness, not only usage counts."
  });

  risks.push({
    risk: "Unclear stakeholder alignment",
    guardrail: `Validate the roadmap with ${workflow.stakeholders.map((stakeholder) => stakeholder.role).join(", ")} before scaling.`
  });

  return risks;
}

function buildEvaluationPlan(workflow, candidates, steps) {
  const hasSensitiveCandidate = candidates.some((step) => step.data_sensitivity >= 3);
  const hasDraftingCandidate = candidates.some((step) => /draft|report|publish/i.test(step.name));
  const hasExtractionCandidate = candidates.some((step) => /collect|normalize|segment/i.test(step.name));
  const hasHighJudgmentStep = steps.some((step) => step.human_judgment >= 4);

  const metrics = [
    {
      metric: "Cycle-time delta",
      how_to_measure: `Compare pilot completion time with the ${workflow.current_baseline.cycle_time_hours}-hour baseline.`
    },
    {
      metric: "Reviewer edit rate",
      how_to_measure: "Count substantive edits per generated or AI-assisted output before approval."
    },
    {
      metric: "Override and escalation rate",
      how_to_measure: "Track how often humans reject, rewrite, or escalate AI-supported recommendations."
    },
    {
      metric: "User confidence",
      how_to_measure: "Ask pilot users whether the workflow improved clarity, speed, and trust on a 1-5 scale."
    }
  ];

  if (hasExtractionCandidate) {
    metrics.push({
      metric: "Extraction and redaction quality",
      how_to_measure: "Sample outputs for missing fields, incorrect extraction, and accidental sensitive-data retention."
    });
  }

  if (hasDraftingCandidate) {
    metrics.push({
      metric: "Factuality and source grounding",
      how_to_measure: "Review whether claims are traceable to approved inputs and whether facts are separated from interpretation."
    });
  }

  if (hasSensitiveCandidate || hasHighJudgmentStep) {
    metrics.push({
      metric: "Human-review compliance",
      how_to_measure: "Verify that required reviewers had clear criteria, authority, time, and escalation paths."
    });
  }

  return metrics;
}

function buildEvalPackages(workflow, candidates) {
  const selected = candidates.slice(0, 3);
  if (selected.length === 0) {
    return [
      {
        candidate: "No candidate selected",
        objective: "Collect clearer workflow baselines before running an AI pilot.",
        pass_fail_gate: "Do not proceed until baseline quality, owner accountability, and approved input sources are defined.",
        success_rubric: [
          "Workflow baseline is measurable.",
          "Human owner can explain where AI support would change the work.",
          "Risk and source boundaries are clear enough for pilot scoping."
        ],
        golden_synthetic_cases: [
          "Synthetic happy path input with expected output.",
          "Synthetic ambiguous input that should trigger human clarification.",
          "Synthetic sensitive input that should be rejected or redacted."
        ],
        failure_taxonomy: [
          "Unclear business objective",
          "Unapproved source material",
          "No reviewer authority",
          "No measurable baseline"
        ],
        review_signals: [
          "Sponsor confirms a real decision or workflow will change.",
          "Reviewer can identify pass/fail examples before the model is introduced."
        ]
      }
    ];
  }

  return selected.map((candidate) => buildCandidateEvalPackage(workflow, candidate));
}

function buildCandidateEvalPackage(workflow, candidate) {
  const riskPrefix = candidate.risk_tier === "strict-review"
    ? "Proceed only after senior review confirms"
    : "Proceed only if reviewer sampling confirms";

  return {
    candidate: candidate.name,
    objective: `Validate whether AI support for "${candidate.name}" improves the workflow without weakening accountability, provenance, or human review.`,
    pass_fail_gate: `${riskPrefix} approved-source grounding, zero unresolved privacy violations, reviewer edit rate below the ${workflow.current_baseline.rework_rate_percent}% baseline rework rate, and documented escalation for all high-risk cases.`,
    success_rubric: [
      "Outputs are grounded in approved or synthetic inputs.",
      "Facts, interpretation, and recommendations are visibly separated.",
      "Human reviewer can approve, reject, or escalate with clear criteria.",
      "Cycle time improves without increasing substantive reviewer edits.",
      "Users can explain when not to use the AI-supported workflow."
    ],
    golden_synthetic_cases: buildGoldenSyntheticCases(candidate),
    failure_taxonomy: [
      "Unsupported claim or hallucinated source",
      "Sensitive data retained when it should be redacted",
      "Over-confident recommendation on ambiguous evidence",
      "Persona or private communication style copied without consent",
      "Reviewer bypassed, rushed, or given unclear authority"
    ],
    review_signals: [
      "Reviewer edit count per output",
      "Escalation frequency and reason",
      "Source-grounding pass rate",
      "Redaction or privacy misses",
      "User confidence and repeat usage after the first pilot"
    ]
  };
}

function buildGoldenSyntheticCases(candidate) {
  const joined = candidate.name.toLowerCase();
  if (joined.includes("collect") || joined.includes("normalize") || joined.includes("segment")) {
    return [
      "Clean synthetic export with complete fields should produce the expected normalized table.",
      "Messy synthetic export with missing metadata should flag incomplete records instead of guessing.",
      "Synthetic sensitive comment should be redacted before any shared summary."
    ];
  }

  if (joined.includes("draft") || joined.includes("report") || joined.includes("publish")) {
    return [
      "Balanced synthetic evidence should produce a concise draft with facts separated from interpretation.",
      "Conflicting synthetic feedback should trigger caveats and reviewer questions.",
      "Thin evidence should produce a refusal to over-claim rather than a confident recommendation."
    ];
  }

  if (joined.includes("follow") || joined.includes("adoption")) {
    return [
      "Completed action plan should generate the right next follow-up and owner reminder.",
      "Stale action plan should flag missing evidence instead of inventing impact.",
      "Sensitive blocker should route to the accountable owner, not a broad distribution list."
    ];
  }

  return [
    "Happy path synthetic input should produce an output that matches the reviewer rubric.",
    "Ambiguous synthetic input should ask for clarification or escalate.",
    "Sensitive synthetic input should trigger redaction, refusal, or named-owner review."
  ];
}

function buildKpis(workflow, candidates) {
  const candidateHours = candidates.reduce((sum, step) => sum + step.time_hours, 0);
  const baselineHours = workflow.current_baseline.cycle_time_hours;
  const potentialHours = Math.round(candidateHours * 0.35 * 10) / 10;

  return [
    {
      metric: "Cycle-time reduction",
      definition: `Target a ${Math.min(35, Math.max(10, Math.round((potentialHours / baselineHours) * 100)))}% reduction after piloting the top candidates.`
    },
    {
      metric: "First-pass quality",
      definition: "Track reviewer edits per output and whether facts, interpretation, and recommendations are clearly separated."
    },
    {
      metric: "Adoption depth",
      definition: "Measure the share of target users who reuse the AI-supported workflow at least twice, not just workshop attendance."
    },
    {
      metric: "Human-review compliance",
      definition: "Track whether high-judgment or sensitive steps retain explicit human approval before distribution."
    },
    {
      metric: "Stakeholder usefulness",
      definition: "Ask executive and operating stakeholders whether outputs improved decision speed or action clarity."
    }
  ];
}

function buildRoadmap(candidates) {
  const first = candidates[0];
  const second = candidates[1];

  return [
    {
      phase: "Pilot",
      action: first
        ? `Prototype AI support for "${first.name}" with synthetic data, one sponsor, one accountable owner, and a defined support path.`
        : "Collect better baselines before selecting an AI pilot."
    },
    {
      phase: "Validate",
      action: "Compare baseline vs pilot on cycle time, first-pass quality, and reviewer confidence."
    },
    {
      phase: "Expand",
      action: second
        ? `Add "${second.name}" only after pilot guardrails, target-user onboarding, and feedback cadence are stable.`
        : "Expand only if the first pilot shows measurable value and review discipline."
    },
    {
      phase: "Institutionalize",
      action: "Convert the pilot into a reusable playbook with owner roles, approved inputs, escalation paths, rollback criteria, and KPI review cadence."
    }
  ];
}

function suggestPattern(step, score) {
  const joined = `${step.name} ${(step.pain_points || []).join(" ")}`.toLowerCase();

  if (score < 58) return "Human-led decision support";
  if (joined.includes("collect") || joined.includes("normalize") || joined.includes("segment")) {
    return "Structured extraction and normalization";
  }
  if (joined.includes("draft") || joined.includes("report") || joined.includes("publish")) {
    return "Draft generation with human approval";
  }
  if (joined.includes("follow") || joined.includes("adoption")) {
    return "Adoption tracker and next-action recommender";
  }
  if (joined.includes("workshop") || joined.includes("exercise")) {
    return "Personalized exercise generator";
  }
  return "Workflow copilot with reviewer checkpoint";
}

function buildResponsibleSkillCapture(workflow, steps) {
  return {
    default_boundary: "Capture team-owned process and role capability, not a private replica of an employee's personality, chat style, or unapproved judgment traces.",
    allowed_sources: [
      "Synthetic examples created for the pilot",
      "Approved work artifacts with clear business purpose",
      "Role/process playbooks reviewed by the accountable owner",
      "Public or internal policy documents that are allowed for the pilot scope"
    ],
    disallowed_sources: [
      "Private chats, emails, or personal notes without explicit consent and legal review",
      "Employee personality, humor, conflict style, or informal communication habits",
      "Sensitive employee feedback, health, family, compensation, or performance details",
      "Materials with unclear ownership, retention, deletion, or attribution rights"
    ],
    operating_principles: [
      "Separate capability track from behavior or persona track.",
      "Prefer capability-only role playbooks for enterprise workflows.",
      "Let contributors inspect, correct, and request deletion of captured knowledge.",
      "Treat skill capture as an operating-model decision, not only a productivity tactic."
    ],
    step_decisions: steps.map((step) => ({
      step: step.name,
      capture_intent: step.skill_capture.capture_intent,
      risk_score: step.skill_capture.risk_score,
      risk_label: step.skill_capture.risk_label,
      recommendation: step.skill_capture.recommendation,
      required_controls: step.skill_capture.required_controls
    })),
    stakeholder_review: `Review capture decisions with ${workflow.stakeholders.map((stakeholder) => stakeholder.role).join(", ")} before any pilot uses real enterprise material.`
  };
}

function assessSkillCapture(step, judgment, sensitivity) {
  const capture = step.skill_capture || {};
  const captureIntent = capture.capture_intent || inferCaptureIntent(step);
  const consentStatus = capture.consent_status || defaultConsent(captureIntent);
  const sourceBoundary = capture.source_boundary || defaultSourceBoundary(captureIntent);
  const ownershipModel = capture.ownership_model || defaultOwnership(captureIntent);
  const deletionOrRollback = capture.deletion_or_rollback || defaultLifecycle(captureIntent);
  const attributionModel = capture.attribution_model || defaultAttribution(captureIntent);
  const personaStyleRisk = toScale(capture.persona_style_risk ?? inferPersonaRisk(step, judgment, sensitivity));

  const rawScore =
    (INTENT_RISK[captureIntent] ?? 20) +
    (SOURCE_RISK[sourceBoundary] ?? 20) +
    (CONSENT_RISK[consentStatus] ?? 15) +
    (OWNERSHIP_RISK[ownershipModel] ?? 15) +
    (LIFECYCLE_RISK[deletionOrRollback] ?? 15) +
    (ATTRIBUTION_RISK[attributionModel] ?? 15) +
    Math.round((personaStyleRisk / 5) * 15) +
    (judgment >= 4 ? 5 : 0) +
    (sensitivity >= 4 ? 5 : 0);

  const riskScore = Math.max(0, Math.min(100, rawScore));
  const riskLabel = SKILL_CAPTURE_RISK_LABELS.find((item) => riskScore >= item.min).label;

  return {
    capture_intent: captureIntent,
    consent_status: consentStatus,
    source_boundary: sourceBoundary,
    ownership_model: ownershipModel,
    deletion_or_rollback: deletionOrRollback,
    attribution_model: attributionModel,
    persona_style_risk: personaStyleRisk,
    risk_score: riskScore,
    risk_label: riskLabel,
    recommendation: recommendSkillCapture({
      captureIntent,
      consentStatus,
      sourceBoundary,
      riskLabel
    }),
    required_controls: requiredSkillCaptureControls({
      captureIntent,
      consentStatus,
      sourceBoundary,
      ownershipModel,
      deletionOrRollback,
      attributionModel,
      riskLabel
    })
  };
}

function inferCaptureIntent(step) {
  const joined = `${step.name} ${(step.pain_points || []).join(" ")}`.toLowerCase();
  if (joined.includes("review") || joined.includes("recommend") || joined.includes("risk") || joined.includes("narrative")) {
    return "role_capability";
  }
  if (joined.includes("collect") || joined.includes("normalize") || joined.includes("segment") || joined.includes("follow")) {
    return "process_playbook";
  }
  return "process_playbook";
}

function inferPersonaRisk(step, judgment, sensitivity) {
  const joined = `${step.name} ${(step.inputs || []).join(" ")} ${(step.pain_points || []).join(" ")}`.toLowerCase();
  if (joined.includes("tone") || joined.includes("style") || joined.includes("sensitive comments")) return 4;
  if (judgment >= 4 || sensitivity >= 4) return 3;
  return 2;
}

function defaultConsent(intent) {
  return intent === "not_applicable" ? "not_applicable" : "needs_review";
}

function defaultSourceBoundary(intent) {
  return intent === "not_applicable" ? "synthetic_only" : "approved_work_artifacts";
}

function defaultOwnership(intent) {
  return intent === "not_applicable" ? "not_applicable" : "employee_review_required";
}

function defaultLifecycle(intent) {
  return intent === "not_applicable" ? "not_applicable" : "needs_definition";
}

function defaultAttribution(intent) {
  return intent === "not_applicable" ? "not_applicable" : "undefined";
}

function recommendSkillCapture({ captureIntent, consentStatus, sourceBoundary, riskLabel }) {
  if (consentStatus === "prohibited" || sourceBoundary === "private_communications" || captureIntent === "persona_or_style") {
    return "Do not capture as a person-grounded skill; redesign as a capability-only role or process playbook.";
  }
  if (riskLabel === "high") {
    return "Pause skill capture until consent, provenance, attribution, deletion, and rollback controls are explicit.";
  }
  if (riskLabel === "medium") {
    return "Capture capability-only with contributor review, source boundaries, and deletion or rollback rights.";
  }
  return "Safe to document as a team process or role playbook with approved or synthetic sources.";
}

function requiredSkillCaptureControls({
  captureIntent,
  consentStatus,
  sourceBoundary,
  ownershipModel,
  deletionOrRollback,
  attributionModel,
  riskLabel
}) {
  const controls = ["source registry"];

  if (captureIntent === "role_capability" || riskLabel !== "low") {
    controls.push("capability/persona separation");
  }
  if (consentStatus !== "approved" && consentStatus !== "not_applicable") {
    controls.push("explicit consent review");
  }
  if (sourceBoundary !== "synthetic_only") {
    controls.push("approved-source boundary");
  }
  if (ownershipModel !== "team_owned" && ownershipModel !== "not_applicable") {
    controls.push("employee or stakeholder review");
  }
  if (deletionOrRollback !== "defined" && deletionOrRollback !== "not_applicable") {
    controls.push("deletion and rollback path");
  }
  if (attributionModel === "undefined") {
    controls.push("attribution or compensation decision");
  }
  if (captureIntent === "persona_or_style" || sourceBoundary === "private_communications") {
    controls.push("persona capture prohibition by default");
  }

  return [...new Set(controls)];
}

function suggestHumanReview(step) {
  if (step.data_sensitivity >= 4 || step.human_judgment >= 5) {
    return "Mandatory senior review before output leaves the team";
  }
  if (step.human_judgment >= 4) {
    return "Named owner approves interpretation and recommendation";
  }
  if (step.data_sensitivity >= 3) {
    return "Reviewer checks redaction and source handling";
  }
  return "Spot check before reuse";
}

function suggestRiskTier(judgment, sensitivity) {
  if (judgment >= 5 || sensitivity >= 4) return "strict-review";
  if (judgment >= 4 || sensitivity >= 3) return "human-in-the-loop";
  return "spot-check";
}

function applySafetyGate(label, riskTier) {
  if (riskTier !== "strict-review") return label;
  if (label.label === "high") {
    return {
      label: "medium",
      recommendation: "Prototype only after privacy, security, and senior-review gates"
    };
  }
  return {
    label: label.label,
    recommendation: label.label === "low"
      ? label.recommendation
      : "Prototype only after privacy, security, and senior-review gates"
  };
}

function suggestEvidence(step, score) {
  if (score < 58) {
    return "decision rationale, exception examples, and stakeholder confidence before any automation";
  }

  const joined = `${step.name} ${(step.pain_points || []).join(" ")}`.toLowerCase();
  if (joined.includes("follow") || joined.includes("adoption")) {
    return "baseline adoption rate, repeat usage, follow-up completion, and blocker categories";
  }
  if (joined.includes("draft") || joined.includes("report") || joined.includes("publish")) {
    return "reviewer edits, factual error rate, cycle time, and decision usefulness";
  }
  if (joined.includes("collect") || joined.includes("normalize") || joined.includes("segment")) {
    return "input completeness, extraction accuracy, redaction quality, and cycle time";
  }
  return "cycle time, first-pass quality, reviewer confidence, and escalation frequency";
}

function renderScoreRationale(step) {
  const parts = [
    `repeatability ${step.score_breakdown.repeatability}`,
    `low-judgment ${step.score_breakdown.low_judgment}`,
    `low-sensitivity ${step.score_breakdown.low_sensitivity}`,
    `effort ${step.score_breakdown.effort}`,
    `pain ${step.score_breakdown.pain_points}`
  ];
  return parts.join(" + ");
}

function renderTopCandidate(candidate) {
  if (!candidate) return "No candidate selected; collect better workflow baselines first.";
  return `${candidate.name} (${candidate.ai_fit_score}, ${candidate.ai_fit_label}) - ${candidate.evidence_to_collect}`;
}

function renderSkillCaptureCell(skillCapture) {
  return `${skillCapture.risk_score} (${skillCapture.risk_label})`;
}

function toScale(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 3;
  return Math.max(1, Math.min(5, number));
}

function escapePipes(value) {
  return String(value ?? "").replaceAll("|", "\\|");
}
