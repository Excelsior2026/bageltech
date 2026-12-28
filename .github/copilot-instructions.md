# Mandatory AI Contribution Policy

All GitHub Copilot and other AI-assisted work in this repository must comply with [AI_ATTRIBUTION.md](../AI_ATTRIBUTION.md). Use exact model/version attribution for AI-authored commits and attributable artifacts. AI-drafted PRs require final-head review by a different model and must identify both models.

Merge rule ([ADR-003](../docs/adr/ADR-003-ai-author-merge-after-independent-approval.md), owner directive 2026-12-28): the AI that authored a PR may merge it itself once the different-model reviewer has reviewed the final head SHA, reported no blocking findings and approved. A merge to `main` creates a production deployment, so say so in the PR before merging. All other reserved owner decisions in ADR-002 are unchanged.
