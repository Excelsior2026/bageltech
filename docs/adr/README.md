# Architecture Decision Records

This is the index and working guide for architecture and other consequential decision records in this repository.

## Repository convention

- Canonical ADR directory: `docs/adr/`
- Template: [ADR-TEMPLATE.md](ADR-TEMPLATE.md)
- Preserve existing numbering, naming, status, and approval conventions.
- Add each new ADR to the record list below and link it from the related issue, pull request, and evidence.

## Documentation and review roles

For substantial engineering work, the orchestrator assigns three distinct roles, each separate from the implementation author and from one another:

1. **Documentation Steward:** audits ADR coverage, drafts evidence-backed ADRs, maintains this index and implementation evidence, and reconciles documents with the final commit. It does not approve its own ADRs or invent history.
2. **Owner Review and Approval Delegate:** reviews requirements fit, evidence, risks, acceptance criteria, and ADR completeness. It may approve or request changes only within explicitly delegated, non-reserved authority. It cannot claim human-owner identity, grant itself authority, waive mandatory controls, approve material policy on behalf of the human owner, or authorize merge/deployment/production publication. (Separately, [ADR-003](ADR-003-ai-author-merge-after-independent-approval.md) lets the authoring AI merge its own PR after independent approval; that is not a power of this delegate role.)
3. **Principal Systems Architect:** independently reviews the actual technology stack, dependencies, architecture, integrations, security/reliability implications, maintainability, test strategy, and code quality against the exact commit.

These roles cannot be combined. For independent review, the reviewer must use a distinct underlying model identity from the implementer and from the other independent review role. Separate sessions, prompts, personas, or reasoning-effort settings using the same underlying model do not satisfy the requirement. The repository's existing human approval and independent review rules remain in force.

## When to write an ADR

Create or update a detailed ADR for consequential architecture, security, privacy, identity/access, tenancy, API, data/migration, dependency, technology-stack, build/release/deployment, operations, accessibility, reliability, governance, or material testing/code-quality decisions. Record the decision before or alongside implementation. Do not create ADRs for trivial implementation details.

Each record must capture context, constraints, evidence, options (including doing nothing), decision and rationale, consequences/tradeoffs, security/privacy/accessibility/operations implications, risks and mitigation or rollback, validation, follow-up ownership, and links. Use [ADR-TEMPLATE.md](ADR-TEMPLATE.md).

## Substantial engineering work

Work is substantial when it affects production behavior, public APIs or integrations, security/privacy/authorization, data models/migrations/retention, operationally significant dependencies, infrastructure/deployment, material user-facing behavior, governance or lifecycle policy, or reliability/performance commitments. A multi-component refactor or work requiring a test plan and rollback strategy is also substantial.

## Proportionate review and exceptions

- **Documentation-only:** genuinely editorial changes may use proportionate review. Changes to governance, security procedures, architecture, operational commitments, or release procedures are substantive even if they modify only Markdown files.
- **Emergency:** an emergency exception requires a documented justification, defined scope, authorized decision-maker, expiration condition, compensating controls, retrospective review, and evidence reconciliation. No agent may unilaterally waive mandatory security or human-authorization requirements.
- If distinct independent reviewers are unavailable, record the limitation and do not claim the review occurred.

## Retrospective records

For retrospective records, label them **Retrospective**, use the date the record is written, cite repository evidence, separate facts from inference, and identify unknown original dates, authors, intent, or approval. Never invent history. Keep status Proposed or Pending until approval under this repository's rules.

## Existing ADR records

- [`ADR-001-deployment-traceability.md`](ADR-001-deployment-traceability.md) — status is recorded in the ADR.
- [`ADR-002-engineering-governance-model-review.md`](ADR-002-engineering-governance-model-review.md) — Approved governance model; owner-approved 2026-12-03. Its reservation of merges to the owner is amended by ADR-003.
- [`ADR-003-ai-author-merge-after-independent-approval.md`](ADR-003-ai-author-merge-after-independent-approval.md) — Approved by owner directive 2026-12-28: the authoring AI may merge its own PR after a different-model reviewer approves the final head with no blocking findings.
