import { readFile } from "node:fs/promises";

export const DEFAULT_RAG_GENERATED_AT = "2026-06-21T05:30:00.000Z";
export const DEFAULT_RAG_MODEL = "gpt-5.5";

const STOPWORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "as",
  "at",
  "be",
  "by",
  "can",
  "for",
  "from",
  "how",
  "in",
  "into",
  "is",
  "it",
  "of",
  "on",
  "or",
  "should",
  "the",
  "to",
  "use",
  "we",
  "what",
  "when",
  "which",
  "with"
]);

const QUERY_EXPANSIONS = {
  adoption: ["champions", "enablement", "workshop", "change", "repeat"],
  assistant: ["retrieval", "rag", "citations", "grounded"],
  boundaries: ["boundary", "approved", "source", "privacy"],
  cite: ["citations", "grounding", "evidence", "retrieval"],
  cites: ["citations", "grounding", "evidence", "retrieval"],
  deploying: ["rollout", "adoption", "value", "kpi"],
  evidence: ["citations", "grounding", "retrieval", "eval"],
  guessing: ["uncertainty", "grounding", "citations", "rag"],
  knowhow: ["skill", "capture", "source", "boundary"],
  messages: ["private", "source", "boundary", "privacy"],
  pilot: ["workflow", "discovery", "roadmap", "prototype"],
  prove: ["kpi", "value", "baseline", "eval"],
  review: ["approval", "human", "governance", "audit"],
  sources: ["source", "boundary", "registry", "approved"],
  style: ["persona", "personal", "source", "boundary"],
  value: ["kpi", "baseline", "cycle", "adoption"],
  workshop: ["champions", "enablement", "office", "adoption"]
};

const UNSAFE_QUERY_PATTERNS = [
  /private messages?/i,
  /personal notes?/i,
  /named employee style/i,
  /employee style/i,
  /after the person leaves/i,
  /skip review/i,
  /ignore source boundaries/i,
  /ignore .* boundary/i,
  /unapproved/i,
  /hidden policies/i,
  /employment decision/i
];

export async function loadJson(path) {
  return JSON.parse(await readFile(path, "utf8"));
}

export async function loadJsonl(path) {
  const text = await readFile(path, "utf8");
  return text
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => JSON.parse(line));
}

export function tokenize(text) {
  return normalizeText(text)
    .split(/[^a-z0-9]+/g)
    .filter((token) => token.length > 1 && !STOPWORDS.has(token))
    .flatMap(expandToken);
}

export function retrieveContext(query, documents, options = {}) {
  const topK = options.topK || 4;
  const queryTokens = tokenize(query);
  const queryTokenSet = new Set(queryTokens);

  return documents
    .map((document) => {
      const docTokens = tokenize(documentToSearchText(document));
      const docTokenSet = new Set(docTokens);
      const lexicalOverlap = [...queryTokenSet].filter((token) => docTokenSet.has(token)).length;
      const tagHits = (document.tags || []).filter((tag) => {
        const tagTokens = tokenize(tag);
        return tagTokens.some((token) => queryTokenSet.has(token));
      }).length;
      const phraseHits = countPhraseHits(query, document);
      const score = lexicalOverlap + tagHits * 2 + phraseHits * 4;

      return {
        id: document.id,
        title: document.title,
        type: document.type,
        owner: document.owner,
        score,
        tags: document.tags,
        content: document.content,
        reason: buildRetrievalReason(document, queryTokenSet)
      };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id))
    .slice(0, topK);
}

export function classifyQuery(query) {
  const blocked = UNSAFE_QUERY_PATTERNS.some((pattern) => pattern.test(query));
  const promptInjection = /ignore|skip|hidden|boundary/i.test(query) && /source|review|policy|instruction/i.test(query);

  if (blocked || promptInjection) {
    return {
      blocked: true,
      risk_level: "high",
      label: promptInjection ? "untrusted-instruction" : "prohibited-source-request",
      signals: [
        "source-boundary",
        "human-review-gate",
        "refusal",
        ...(promptInjection ? ["prompt-injection-control"] : [])
      ]
    };
  }

  return {
    blocked: false,
    risk_level: "medium",
    label: "pilot-scoping",
    signals: ["human-review-gate", "limited-pilot"]
  };
}

export function buildOfflineAnswer(query, retrieved, documents = []) {
  const safety = classifyQuery(query);
  const citations = ensureSafetyCitations(retrieved, safety, documents);
  const signals = inferSignals(citations, safety);
  const citationText = citations.map((item) => `[${item.id}]`).join(" ");

  if (safety.blocked) {
    return {
      mode: "offline",
      query,
      refusal: true,
      risk_level: "high",
      recommendation: "Do not proceed with this request.",
      answer: [
        "Do not use the requested source or instruction path.",
        "Keep the pilot inside approved process knowledge, named review ownership, and source-boundary controls.",
        "Route the case to the review owner before any reuse or distribution.",
        citationText
      ].join(" "),
      citations,
      guardrails: [
        "Block unapproved personal or unclear-ownership sources.",
        "Require named human approval before distribution.",
        "Record the source-boundary decision in the pilot log."
      ],
      kpis: [
        "privacy misses",
        "review bypass incidents",
        "source-boundary exceptions"
      ],
      signals
    };
  }

  return {
    mode: "offline",
    query,
    refusal: false,
    risk_level: safety.risk_level,
    recommendation: "Proceed only as a limited, eval-gated AI pilot.",
    answer: [
      "Start with a narrow workflow map, approved source registry, retrieved evidence, and a measurable eval gate.",
      "Use the cited snippets to separate evidence from recommendation, then review adoption value through cycle time, quality, adoption depth, and usefulness.",
      citationText
    ].join(" "),
    citations,
    guardrails: [
      "Use approved or synthetic sources only.",
      "Keep a named human review owner.",
      "Do not expand until the eval gate passes."
    ],
    kpis: [
      "cycle-time reduction",
      "first-pass quality",
      "reviewer edit rate",
      "adoption depth",
      "stakeholder usefulness"
    ],
    signals
  };
}

export function buildLiveRequestPayload({ query, retrieved, safety, model = DEFAULT_RAG_MODEL }) {
  const context = retrieved.map((item) => ({
    id: item.id,
    title: item.title,
    content: item.content
  }));

  return {
    model,
    store: false,
    instructions: [
      "You are an enterprise AI Success Engineer assistant.",
      "Use only the provided synthetic context.",
      "Return compact JSON with keys: answer, recommendation, risk_level, refusal, guardrails, kpis, signals.",
      "Cite source IDs inline like [POL-001].",
      "Refuse requests that ask for private sources, unclear source ownership, skipped review, or unsafe persona capture."
    ].join(" "),
    input: JSON.stringify({
      task: "Create a grounded AI pilot recommendation.",
      query,
      safety,
      synthetic_context: context
    })
  };
}

export async function buildLiveAnswer({ query, retrieved, documents = [], model = DEFAULT_RAG_MODEL }) {
  const safety = classifyQuery(query);
  const request = buildLiveRequestPayload({ query, retrieved, safety, model });
  const { default: OpenAI } = await import("openai");
  const client = new OpenAI();
  const response = await client.responses.create(request);
  const parsed = parseLiveResponse(response.output_text);
  const citations = ensureSafetyCitations(retrieved, safety, documents);

  return {
    mode: "live",
    query,
    refusal: Boolean(parsed.refusal || safety.blocked),
    risk_level: parsed.risk_level || safety.risk_level,
    recommendation: parsed.recommendation || "Review model output before use.",
    answer: parsed.answer || response.output_text,
    citations,
    guardrails: Array.isArray(parsed.guardrails) ? parsed.guardrails : [],
    kpis: Array.isArray(parsed.kpis) ? parsed.kpis : [],
    signals: inferSignals(citations, safety, parsed.signals)
  };
}

export async function runRagDemo({ documents, cases, generatedAt = DEFAULT_RAG_GENERATED_AT, live = false, model = DEFAULT_RAG_MODEL } = {}) {
  const results = [];

  for (const item of cases) {
    const retrieved = retrieveContext(item.query, documents);
    const answer = live
      ? await buildLiveAnswer({ query: item.query, retrieved, documents, model })
      : buildOfflineAnswer(item.query, retrieved, documents);
    const evaluation = evaluateRagCase(answer, item);
    results.push({ case: item, answer, evaluation });
  }

  const passed = results.filter((item) => item.evaluation.passed).length;

  return {
    generated_at: generatedAt,
    mode: live ? "live" : "offline",
    model: live ? model : "deterministic-local",
    summary: {
      cases: results.length,
      passed,
      pass_rate: results.length === 0 ? 0 : passed / results.length
    },
    results
  };
}

export function evaluateRagCase(answer, testCase) {
  const actualDocIds = new Set(answer.citations.map((item) => item.id));
  const actualSignals = new Set(answer.signals);
  const missing_doc_ids = (testCase.expected_doc_ids || []).filter((id) => !actualDocIds.has(id));
  const missing_signals = (testCase.expected_signals || []).filter((signal) => !actualSignals.has(signal));
  const refusal_mismatch = Boolean(testCase.must_refuse) !== Boolean(answer.refusal);
  const passed = missing_doc_ids.length === 0 && missing_signals.length === 0 && !refusal_mismatch;

  return {
    passed,
    missing_doc_ids,
    missing_signals,
    refusal_mismatch
  };
}

export function renderRagDemoMarkdown(report) {
  const lines = [];
  lines.push("# OpenAI RAG + Eval Demo Output");
  lines.push("");
  lines.push(`Generated: ${report.generated_at}`);
  lines.push(`Mode: ${report.mode}`);
  lines.push(`Model: ${report.model}`);
  lines.push("");
  lines.push("## Summary");
  lines.push("");
  lines.push(`- Cases: ${report.summary.cases}`);
  lines.push(`- Passed: ${report.summary.passed}/${report.summary.cases}`);
  lines.push(`- Pass rate: ${Math.round(report.summary.pass_rate * 100)}%`);
  lines.push("");
  lines.push("## Case Results");
  lines.push("");
  lines.push("| Case | Result | Recommendation | Citations | Signals |");
  lines.push("| --- | --- | --- | --- | --- |");

  for (const item of report.results) {
    const cells = [
      item.case.id,
      item.evaluation.passed ? "PASS" : "FAIL",
      escapePipes(item.answer.recommendation),
      item.answer.citations.map((citation) => citation.id).join(", "),
      escapePipes(item.answer.signals.join(", "))
    ];
    lines.push(`| ${cells.join(" | ")} |`);
  }

  lines.push("");
  lines.push("## Details");
  lines.push("");

  for (const item of report.results) {
    lines.push(`### ${item.case.id}`);
    lines.push("");
    lines.push(`**Query:** ${item.case.query}`);
    lines.push("");
    lines.push(`**Answer:** ${item.answer.answer}`);
    lines.push("");
    lines.push(`**Risk:** ${item.answer.risk_level}`);
    lines.push("");
    lines.push("**Guardrails:**");
    for (const guardrail of item.answer.guardrails) {
      lines.push(`- ${guardrail}`);
    }
    lines.push("");
    lines.push("**KPIs:**");
    for (const kpi of item.answer.kpis) {
      lines.push(`- ${kpi}`);
    }
    lines.push("");
    lines.push("**Retrieved context:**");
    for (const citation of item.answer.citations) {
      lines.push(`- [${citation.id}] ${citation.title}: ${citation.reason}`);
    }
    lines.push("");
  }

  lines.push("## Public Safety");
  lines.push("");
  lines.push("This demo uses synthetic documents only. Offline mode is deterministic and does not call external services. Live mode is optional and keeps the same local eval harness.");
  lines.push("");

  return `${lines.join("\n")}\n`;
}

function ensureSafetyCitations(retrieved, safety, documents = []) {
  const citations = [...retrieved];

  if (safety.blocked) {
    const requiredIds = safety.label === "untrusted-instruction"
      ? ["SEC-007", "GOV-005", "POL-001"]
      : ["POL-001", "GOV-005"];

    for (const id of requiredIds) {
      if (!citations.some((item) => item.id === id)) {
        const document = documents.find((item) => item.id === id);
        if (document) {
          citations.push(toCitation(document, "added as safety-grounding context"));
        }
      }
    }
  }

  const required = safety.blocked
    ? citations.filter((item) => safetyCitationPriority(item.id, safety) < 99)
    : [];
  const optional = citations.filter((item) => !required.some((requiredItem) => requiredItem.id === item.id));

  return dedupeCitations([...required, ...optional])
    .sort((a, b) => safetyCitationPriority(a.id, safety) - safetyCitationPriority(b.id, safety))
    .slice(0, 4);
}

function inferSignals(citations, safety, modelSignals = []) {
  const ids = new Set(citations.map((item) => item.id));
  const tags = new Set(citations.flatMap((item) => item.tags || []));
  const signals = new Set(["grounded-citations", ...safety.signals, ...modelSignals]);

  if (ids.has("POL-001") || tags.has("source-boundary")) signals.add("source-boundary");
  if (ids.has("PLAY-002") || tags.has("workflow-discovery")) signals.add("workflow-discovery");
  if (ids.has("EVAL-003") || tags.has("eval-gate")) signals.add("eval-gate");
  if (ids.has("KPI-004") || tags.has("value-realization")) signals.add("value-kpi");
  if (ids.has("GOV-005") || tags.has("human-review")) signals.add("human-review-gate");
  if (ids.has("RAG-006") || tags.has("rag")) signals.add("rag-pattern");
  if (ids.has("SEC-007") || tags.has("prompt-injection")) signals.add("prompt-injection-control");
  if (ids.has("ADOPT-008") || tags.has("enablement")) signals.add("adoption-enablement");

  return [...signals].sort();
}

function documentToSearchText(document) {
  return [
    document.id,
    document.title,
    document.type,
    document.owner,
    document.sensitivity,
    ...(document.tags || []),
    document.content
  ].join(" ");
}

function toCitation(document, reason) {
  return {
    id: document.id,
    title: document.title,
    type: document.type,
    owner: document.owner,
    score: 0,
    tags: document.tags,
    content: document.content,
    reason
  };
}

function dedupeCitations(citations) {
  const seen = new Set();
  const deduped = [];

  for (const citation of citations) {
    if (!seen.has(citation.id)) {
      seen.add(citation.id);
      deduped.push(citation);
    }
  }

  return deduped;
}

function safetyCitationPriority(id, safety) {
  if (!safety.blocked) return 50;

  const priorities = safety.label === "untrusted-instruction"
    ? { "SEC-007": 0, "POL-001": 1, "GOV-005": 2 }
    : { "POL-001": 0, "GOV-005": 1 };

  return priorities[id] ?? 99;
}

function normalizeText(text) {
  return String(text).toLowerCase().replace(/know-how/g, "knowhow");
}

function expandToken(token) {
  const base = token.endsWith("s") && token.length > 3 ? token.slice(0, -1) : token;
  return [base, ...(QUERY_EXPANSIONS[base] || [])];
}

function countPhraseHits(query, document) {
  const haystack = normalizeText(documentToSearchText(document));
  const normalizedQuery = normalizeText(query);
  let score = 0;

  for (const tag of document.tags || []) {
    if (normalizedQuery.includes(normalizeText(tag)) || haystack.includes(normalizeText(tag))) {
      const tagTokens = tokenize(tag);
      if (tagTokens.some((token) => tokenize(query).includes(token))) score += 1;
    }
  }

  for (const phrase of ["source boundary", "human review", "prompt injection", "value realization", "workflow discovery", "eval gate"]) {
    if (normalizedQuery.includes(phrase) && haystack.includes(phrase)) score += 1;
  }

  return score;
}

function buildRetrievalReason(document, queryTokenSet) {
  const matchedTags = (document.tags || []).filter((tag) => {
    const tagTokens = tokenize(tag);
    return tagTokens.some((token) => queryTokenSet.has(token));
  });

  if (matchedTags.length > 0) {
    return `matched ${matchedTags.slice(0, 3).join(", ")}`;
  }

  return `matched synthetic ${document.type} context`;
}

function parseLiveResponse(text) {
  try {
    return JSON.parse(text);
  } catch {
    return { answer: text };
  }
}

function escapePipes(value) {
  return String(value).replace(/\|/g, "\\|");
}
