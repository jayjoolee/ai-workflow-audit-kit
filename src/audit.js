const SCORE_LABELS = [
  { min: 78, label: "high", recommendation: "Automate or augment first" },
  { min: 58, label: "medium", recommendation: "Prototype with human review" },
  { min: 0, label: "low", recommendation: "Keep human-led; use AI only as support" }
];

export function auditWorkflow(workflow) {
  const steps = workflow.current_steps.map((step, index) => auditStep(step, index));
  const candidates = steps
    .filter((step) => step.ai_fit_score >= 58)
    .sort((a, b) => b.ai_fit_score - a.ai_fit_score);

  const risks = buildRisks(workflow, steps);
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
    kpis,
    adoption_roadmap: roadmap
  };
}

export function auditProgram(input) {
  return {
    context: input.context,
    generated_at: new Date().toISOString(),
    audits: input.workflows.map(auditWorkflow)
  };
}

export function auditStep(step, index) {
  const repeatability = toScale(step.repeatability);
  const judgment = toScale(step.human_judgment);
  const sensitivity = toScale(step.data_sensitivity);
  const time = Math.max(0, Number(step.time_hours) || 0);

  const score = Math.round(
    (repeatability / 5) * 30 +
    ((6 - judgment) / 5) * 25 +
    ((6 - sensitivity) / 5) * 20 +
    Math.min(time / 8, 1) * 15 +
    Math.min((step.pain_points || []).length / 3, 1) * 10
  );

  const normalizedScore = Math.max(0, Math.min(100, score));
  const label = SCORE_LABELS.find((item) => normalizedScore >= item.min);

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
    recommendation: label.recommendation,
    suggested_ai_pattern: suggestPattern(step, normalizedScore),
    human_review: suggestHumanReview(step)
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
    lines.push("| # | Step | Owner | AI fit | Pattern | Human review |");
    lines.push("| ---: | --- | --- | --- | --- | --- |");
    for (const step of audit.workflow_map) {
      lines.push(`| ${step.step_number} | ${escapePipes(step.name)} | ${escapePipes(step.owner)} | ${step.ai_fit_score} (${step.ai_fit_label}) | ${escapePipes(step.suggested_ai_pattern)} | ${escapePipes(step.human_review)} |`);
    }
    lines.push("");

    lines.push("### AI Use-Case Candidates");
    lines.push("");
    if (audit.ai_candidates.length === 0) {
      lines.push("No high-confidence AI candidates. Keep this workflow human-led and revisit after collecting better baselines.");
    } else {
      for (const candidate of audit.ai_candidates) {
        lines.push(`- **${candidate.name}**: ${candidate.recommendation}. Pattern: ${candidate.suggested_ai_pattern}.`);
      }
    }
    lines.push("");

    lines.push("### Risks And Guardrails");
    lines.push("");
    for (const risk of audit.risks) {
      lines.push(`- **${risk.risk}**: ${risk.guardrail}`);
    }
    lines.push("");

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
      risk: "Sensitive-data exposure",
      guardrail: "Use synthetic or approved data for pilots; redact personal feedback before model processing."
    });
  }

  if (highJudgment) {
    risks.push({
      risk: "Over-automation of judgment",
      guardrail: "Require named human owners for interpretation, recommendation, and final distribution."
    });
  }

  if (highFit) {
    risks.push({
      risk: "Fast prototype without adoption discipline",
      guardrail: "Define baseline, target users, pilot group, support model, and rollback path before rollout."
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
        ? `Prototype AI support for "${first.name}" with synthetic data and one accountable owner.`
        : "Collect better baselines before selecting an AI pilot."
    },
    {
      phase: "Validate",
      action: "Compare baseline vs pilot on cycle time, first-pass quality, and reviewer confidence."
    },
    {
      phase: "Expand",
      action: second
        ? `Add "${second.name}" only after the pilot guardrails are stable.`
        : "Expand only if the first pilot shows measurable value and review discipline."
    },
    {
      phase: "Institutionalize",
      action: "Convert the pilot into a reusable playbook with owner roles, approved inputs, escalation paths, and KPI review cadence."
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

function toScale(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return 3;
  return Math.max(1, Math.min(5, number));
}

function escapePipes(value) {
  return String(value ?? "").replaceAll("|", "\\|");
}
