<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN OWNER AI ATTRIBUTION POLICY -->
## Mandatory AI attribution and cross-model review

Read and obey [AI_ATTRIBUTION.md](AI_ATTRIBUTION.md) before creating commits, PRs, reviews, issues, releases, or other attributable GitHub artifacts. AI-authored commits must name the exact model/version. AI-drafted PRs require review of the final head SHA by a different model, and both models must be identified.
<!-- END OWNER AI ATTRIBUTION POLICY -->

<!-- PORTFOLIO ADR GOVERNANCE: BEGIN -->
## Consequential decisions, ADRs, and model review roles

Record each consequential decision in a version-controlled ADR under `docs/adr/`, using [docs/adr/README.md](docs/adr/README.md) and [docs/adr/ADR-TEMPLATE.md](docs/adr/ADR-TEMPLATE.md). Preserve existing approval, attribution, review, and status rules.

### Independent model review

Substantive independent reviews require distinct underlying model identities. Separate sessions, prompts, personas, agents, or reasoning-effort settings using the same underlying model do not satisfy this requirement. Record the actual model and provider for each review and review the exact final commit SHA; any material change requires fresh review.

### Substantial engineering work

Work is substantial when it affects architecture or the technology stack; public APIs or integrations; security, privacy, or authorization; data models, migrations, or retention; dependencies with material operational/security implications; infrastructure or deployment; material user-facing behavior; governance or lifecycle policy; or reliability/performance commitments. A multi-component refactor or work requiring a test plan and rollback strategy is also substantial.

### Role boundaries

The orchestrator assigns distinct Documentation Steward, Owner Review and Approval Delegate, and Principal Systems Architect roles for substantial work, separate from the implementation author. The owner-review and principal-architect review agents must use distinct underlying model identities from each other and from the implementation model; the documentation steward must also be separately accountable and must not serve as either independent review role for the same artifact.

- The owner-review delegate may accept only non-reserved criteria within explicitly documented delegated authority.
- It cannot approve its own implementation, grant itself authority, waive mandatory controls, approve material policy on behalf of the human owner, or authorize production publication.
- The documentation steward maintains evidence-backed ADRs and the index but does not approve its own ADRs or invent provenance.
- The principal systems architect independently reviews architecture, dependencies, security/reliability implications, feasibility, attribution enforcement, and review independence.

### Proportionate and emergency review

Genuinely editorial documentation changes may use proportionate review. Changes to governance, security procedures, architecture, operational commitments, or release procedures are substantive even when only Markdown changes. Emergency exceptions require documented justification, defined scope, authorized decision-maker, expiration condition, compensating controls, retrospective review, and evidence reconciliation. No agent may unilaterally waive mandatory security or human-authorization requirements. If distinct reviewers are unavailable, record the limitation and do not claim the review occurred.
<!-- PORTFOLIO ADR GOVERNANCE: END -->
