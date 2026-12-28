# Documentation index

This folder holds decision records and dated work records for the bageltech.net site. For how the site works today, start with the repository [README](../README.md).

> AI-Model: Claude Opus 5.5 (`claude-opus-5-5`)
> AI-Provider: Anthropic
> AI-Tool: Claude Code
> AI-Role: Drafted

## Current, normative records

| File | What it is |
| --- | --- |
| [`adr/README.md`](adr/README.md) | ADR index and working guide |
| [`adr/ADR-001-deployment-traceability.md`](adr/ADR-001-deployment-traceability.md) | Deployment traceability and live-artifact verification |
| [`adr/ADR-002-engineering-governance-model-review.md`](adr/ADR-002-engineering-governance-model-review.md) | Engineering governance model, review roles and reserved owner authority (approved 2026-12-03) |
| [`adr/ADR-003-ai-author-merge-after-independent-approval.md`](adr/ADR-003-ai-author-merge-after-independent-approval.md) | Merge by the authoring AI after independent approval (owner directive 2026-12-28) |
| [`adr/ADR-TEMPLATE.md`](adr/ADR-TEMPLATE.md) | Template for new ADRs |

Repository-level policy lives in [`AI_ATTRIBUTION.md`](../AI_ATTRIBUTION.md) and [`AGENTS.md`](../AGENTS.md).

## Dated records (historical evidence)

These files record past work. They are kept unchanged as evidence. Facts in them were true on the dates they give and may since have changed. Do not treat them as a description of the current site.

| File | Last changed | Covers |
| --- | --- | --- |
| [`REDESIGN_CONTENT_INVENTORY.md`](REDESIGN_CONTENT_INVENTORY.md) | 2026-08-23 | Content mapping for the August 2026 redesign |
| [`design/IA_AND_DESIGN_SYSTEM.md`](design/IA_AND_DESIGN_SYSTEM.md) | 2026-08-23 | Information architecture and design system from the August 2026 redesign. The primary navigation has changed since; the current links are in `src/components/Header.tsx`. |
| [`site-improvement/BASELINE_AUDIT.md`](site-improvement/BASELINE_AUDIT.md) | 2026-12-03 | Baseline audit of production and repository, with later deployment evidence |
| [`site-improvement/IMPLEMENTATION_PLAN.md`](site-improvement/IMPLEMENTATION_PLAN.md) | 2026-11-18 | Plan for the "Slice A" site improvement (PR #15) |
| [`site-improvement/PRODUCT_CONTENT_INVENTORY.md`](site-improvement/PRODUCT_CONTENT_INVENTORY.md) | 2026-11-18 | Product registry inventory at the time of Slice A. The live registry is `PRODUCTS` in `src/content/site.ts`. |
| [`site-improvement/RELEASE_READINESS.md`](site-improvement/RELEASE_READINESS.md) | 2026-12-03 | Go/no-go record for the Slice A release and the 2026-12-03 production deployment |
| [`site-improvement/REMAINING_RISKS.md`](site-improvement/REMAINING_RISKS.md) | 2026-12-03 | Risks still open after Slice A |
| [`site-improvement/TEST_EVIDENCE.md`](site-improvement/TEST_EVIDENCE.md) | 2026-12-03 | Test and smoke-check evidence for Slice A and later deployments |

Later changes to `main` (for example the home page work merged in PR #24 on 2026-12-03, after the last deployment entry in these records) are recorded in pull requests and commit history, not in these files.
