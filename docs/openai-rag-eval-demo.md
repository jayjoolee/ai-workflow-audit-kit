# OpenAI RAG + Eval Demo

This demo shows how the audit kit can move from workflow diagnosis to a small technical proof point:

```text
synthetic knowledge base
  -> retrieval
  -> grounded AI pilot recommendation
  -> source citations
  -> local eval gates
  -> optional OpenAI SDK live mode
```

It is intentionally small. The goal is to demonstrate enterprise AI Success mechanics, not to ship a chatbot.

## Why This Demo Exists

AI Success work often needs to connect four conversations:

- the business workflow and adoption objective
- the approved source boundary
- the technical path for grounded answers
- the eval gate that decides whether to expand

This demo keeps those pieces visible. It uses synthetic documents only and produces a deterministic offline output that CI can verify.

## Run Offline

```bash
npm run demo:rag
npm run check:rag-demo
```

Output:

```text
examples/rag-demo-output.md
```

The offline mode uses local retrieval and template-based grounded recommendations. It checks:

- expected retrieved document IDs
- citation presence
- source-boundary behavior
- unsafe request refusal
- eval and KPI signals
- human-review gate signals

## Optional Live Mode

Live mode uses the OpenAI JavaScript SDK and the Responses API with the same retrieved synthetic context and the same local eval harness.

```bash
export OPENAI_API_KEY="..."
npm run demo:rag:live
```

Optional:

```bash
OPENAI_MODEL=gpt-5.5 npm run demo:rag:live
```

Live mode is not required for CI and should not be used with real company, customer, or employee data.

## Design Notes

- Retrieval is local in default mode so the repository remains reproducible.
- The live adapter uses the same output schema so offline and live outputs can be evaluated consistently.
- The eval harness stays local because portable evals are easier to review in public repositories.
- The demo refuses requests involving private sources, unclear ownership, skipped review, or unsafe persona capture.

## Source Alignment

- OpenAI describes the Responses API as the primary interface for model responses and built-in tools.
- OpenAI's retrieval guide describes semantic search over vector stores and explains why retrieval is useful when combined with model synthesis.
- OpenAI's JavaScript SDK docs show Responses API usage through the `openai` package.
- OpenAI's evaluation guidance recommends clear eval objectives, datasets, metrics, and iteration.
- The original RAG paper frames retrieval as combining model generation with explicit external memory, improving provenance and knowledge updates.

References:

- https://developers.openai.com/api/reference/responses/overview
- https://developers.openai.com/api/docs/guides/retrieval
- https://developers.openai.com/api/reference/typescript
- https://developers.openai.com/api/docs/guides/evaluation-best-practices
- https://arxiv.org/abs/2005.11401
