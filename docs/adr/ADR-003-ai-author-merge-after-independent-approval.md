# ADR-003: Merge by the authoring AI after independent model approval

- **Status:** Approved (owner directive, 2026-12-28)
- **Date:** 2026-12-28
- **Decision owner / approver:** Repository owner (human)
- **Authors / reviewers:** Drafted by Claude Opus 5.5 (`claude-opus-5-5`, Anthropic, Claude Code). Independent review is recorded in the pull request that adds this ADR, not asserted here.
- **Related:** [ADR-001](ADR-001-deployment-traceability.md), [ADR-002](ADR-002-engineering-governance-model-review.md), [AI_ATTRIBUTION.md](../../AI_ATTRIBUTION.md), [AGENTS.md](../../AGENTS.md)
- **Supersedes / superseded by:** Amends ADR-002 in one respect: the reservation of pull request merges to the human owner. ADR-002 otherwise stays in force.

> AI-Model: Claude Opus 5.5 (`claude-opus-5-5`)
> AI-Provider: Anthropic
> AI-Tool: Claude Code
> AI-Role: Drafted

## Context and problem

ADR-002 reserves to the repository owner the decision to merge, release or deploy, except through an explicitly human-approved and human-operated action. In practice, AI-drafted pull requests already receive an independent review by a different model under `AI_ATTRIBUTION.md`, and then wait for the owner to merge them. The owner decided that this wait is not needed when the independent review finds nothing blocking.

On 2026-12-28 the repository owner gave this directive, in an AI chat session, for this and the owner's other repositories:

> "the authoring AI can merge its own PR if the reviewer finds no blocks and approves the PR."

The owner then asked for the rule to be added to every repository. The directive was given in chat, not in a repository artifact, so this ADR is the durable record of it. The drafting model transcribed the quotation; the owner's chat message is the source.

## Constraints and decision drivers

- Independent cross-model review under `AI_ATTRIBUTION.md` stays mandatory.
- A review record must be bound to the exact head commit that is merged.
- In this repository, every push to `main` creates a Vercel production deployment, so a merge also deploys the live site.
- Other reserved authority in ADR-002 (policy ratification, risk acceptance, alias/DNS/settings changes, secrets, delegation) is not part of the directive.

## Decision

1. The AI system that authored a pull request may merge that pull request itself when all of the following are true:
   - a reviewer running a **different underlying model** from the authoring model has reviewed the **current head commit**, as `AI_ATTRIBUTION.md` and ADR-002 define independence;
   - the review reports **no blocking findings** and records an **approval**;
   - the PR body records the drafting model, reviewing model, `Cross-Model-Review: completed` and the reviewed `Review-Commit-SHA`;
   - no material commit was pushed after the reviewed commit.
2. Any blocking finding stops the merge. The author fixes it or explains it, pushes, and obtains a fresh review of the new head.
3. Before merging, the author states in the PR that a merge to `main` creates a production deployment. The owner's directive is the human approval for that automatic deployment. It does not cover manual promotions, rollbacks, domain alias or DNS changes, or Vercel project-setting changes; those stay reserved under ADR-001 and ADR-002.
4. Where `AGENTS.md` asks for separate owner-review and principal-architect reviewers on substantial work, the author obtains both when they are available. If only one distinct reviewer is available, the PR records that the other review role was not filled and does not claim that review occurred, as `AGENTS.md` requires. The merge may then proceed only when the one reviewer approves the final head with no blocking findings.
5. Every other decision that ADR-002 reserves remains with the repository owner.

## Consequences

### Positive

- Reviewed, unblocked work reaches `main` without waiting for the owner.
- The review record stays the condition for merge, so the attribution and SHA rules keep their force.

### Negative / costs

- A merge now deploys production without a human looking at it first. A mistake that the reviewing model misses reaches the live site.
- The quality of the gate depends on the reviewing model and on what it was shown.

## Alternatives considered

| Alternative | Reason not selected |
| --- | --- |
| Keep owner-only merges (ADR-002 as written) | The owner directed otherwise on 2026-12-28. |
| Allow AI merges without independent review | Conflicts with `AI_ATTRIBUTION.md`, which the owner did not change. |
| Allow AI merges but block automatic production deployment | Not part of the directive; would need a Vercel setting change, which is reserved. Listed as a follow-up question. |

## Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| A defect reaches production through an approved merge | Required checks, SHA-bound review, ADR-001 post-deploy verification, owner-authorized rollback |
| A review is stale by the time of merge | Merge only the exact reviewed head; any material push needs a fresh review |
| A model reviews its own work under another label | Independence means a different underlying model identity (ADR-002) |

## Follow-up actions

| Action | Owner | Status |
| --- | --- | --- |
| Add the same rule to `AGENTS.md` and `AI_ATTRIBUTION.md` | Next PR that edits those files | Open. Those files are also changed by open draft PRs #12, #13 and #14, so the PR that adds this ADR does not edit them. Until then, this ADR controls for merge authority. |
| Decide whether AI-merged changes should still deploy to production automatically | Repository owner | Open |

## Change history

| Date | Record | Author |
| --- | --- | --- |
| 2026-12-28 | Created from the owner's directive of the same date | Claude Opus 5.5 (`claude-opus-5-5`), Anthropic, Claude Code |
