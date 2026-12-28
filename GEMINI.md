# Mandatory AI Contribution Policy

Read and obey [AI_ATTRIBUTION.md](AI_ATTRIBUTION.md) before creating commits, PRs, reviews, issues, releases, or other attributable GitHub artifacts. AI-drafted PRs require review of the final head SHA by a different model, and both model names/versions must be recorded.

Merge rule ([ADR-003](docs/adr/ADR-003-ai-author-merge-after-independent-approval.md), owner directive 2026-12-28): the AI that authored a PR may merge it itself once the different-model reviewer has reviewed the final head SHA, reported no blocking findings and approved. A merge to `main` creates a production deployment, so say so in the PR before merging. All other reserved owner decisions in ADR-002 are unchanged.
