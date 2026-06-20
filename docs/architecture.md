# Architecture

AI Workflow Audit Kit is intentionally small. It is a transparent workflow triage engine rather than a hidden scoring model.

```mermaid
flowchart LR
    A["Workflow JSON"] --> B["Schema validation"]
    B --> C["Step-level audit"]
    C --> D["AI fit scoring"]
    C --> E["Skill-capture risk scoring"]
    D --> F["Pilot candidates"]
    E --> G["Responsible Skill Capture Protocol"]
    F --> H["Contextual Eval Package"]
    F --> I["KPI recommendations"]
    G --> J["Markdown / JSON report"]
    H --> J
    I --> J
```

## Design Choices

- JSON schema validation keeps examples explicit and reviewable.
- Scores are transparent and intentionally simple.
- High-sensitivity or high-judgment steps are capped by safety gates.
- Skill-capture risk is scored separately from AI fit.
- Eval packages are generated for pilot candidates before scaling.
- Public examples use synthetic data only.

## Extension Points

- Add more workflow inputs through the JSON schema.
- Adjust scoring weights in `src/audit.js`.
- Add industry-specific synthetic examples under `data/`.
- Translate generated outputs into HTML, slides, or workshop templates.
- Add an optional model-assisted adapter while keeping deterministic sample outputs.
