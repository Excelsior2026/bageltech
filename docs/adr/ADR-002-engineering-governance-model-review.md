# ADR-002: Engineering Governance, Architectural Decision Records and Independent Model Review

**Date:** 2026-12-03
**Status:** Approved
**Decision owner / approver:** Repository owner (human); approved on 2026-12-03
**Authors / reviewers:** Drafted by Iceman Free (`iceman-free`; exact build version unavailable), co-authored/remediated by Big Pickle (`big-pickle`; exact build version unavailable), OpenCode. Independent reviews are recorded in PR #22, not asserted here.
**Related:** [ADR-001](ADR-001-deployment-traceability.md), [ADR index](README.md), [ADR template](ADR-TEMPLATE.md), [AI_ATTRIBUTION.md](../../AI_ATTRIBUTION.md), PR #22
**Supersedes / superseded by:** None; if approved, it supersedes informal undocumented governance practice, not ADR-001.

> AI-Model: Big Pickle (`big-pickle`; exact build version unavailable)
> AI-Provider: OpenCode (`opencode`)
> AI-Tool: OpenCode
> AI-Role: Co-authored
> AI-Contributor: Iceman Free (`iceman-free`; exact build version unavailable) | OpenCode | Documentation Steward draft

---

## Change history

| Date | Record | Author / agent | Notes |
| --- | --- | --- | --- |
| 2026-12-03 | Remediation draft created as ADR-002 | Iceman Free (`iceman-free`, OpenCode) — Documentation Steward role, draft only | This document is a remediation draft. It records the proposed governance model and preserves known provenance gaps. It does not claim human approval, merge approval, or policy ratification. |
| 2026-12-03 | Clarified delegated owner-review limits and underlying-model independence; linked index/template | Big Pickle (`big-pickle`, OpenCode) — orchestrator | Aligns the ADR with the remediated `AGENTS.md` governance instructions and `AI_ATTRIBUTION.md`. |
| 2026-12-03 | Human owner approved ADR-002 | Repository owner (human) | Owner directive in the orchestrator session: approve ADR 2, deploy the site to production, and commit the mode changes. Big Pickle recorded the approval; no policy text was changed as part of the approval. |
| 2026-12-28 | Merge reservation amended by [ADR-003](ADR-003-ai-author-merge-after-independent-approval.md) | Claude Opus 5.5 (`claude-opus-5-5`, Anthropic, Claude Code) — recorded the owner's 2026-12-28 directive | The authoring AI may merge its own PR after a different-model reviewer approves the final head with no blocking findings. Added a pointer to ADR-003 in the reserved-authority list; no other text of this ADR was changed. |

---

## Context and motivation

This repository already contains [ADR-001](ADR-001-deployment-traceability.md), which establishes a decision record for deployment traceability, and [AI_ATTRIBUTION.md](../../AI_ATTRIBUTION.md), which requires exact AI model attribution and independent cross-model review for AI-drafted pull requests. As AI-assisted engineering work increases, the repository needs an explicit governance model that defines how consequential decisions are recorded, how work is delegated, how human authority is preserved, and how independent model review provides evidence without replacing human accountability.

The draft governance change motivating this ADR introduces an ADR index/template and three named governance roles: **Documentation Steward**, **Owner Review and Approval Delegate**, and **Principal Systems Architect**. Additional operational roles — **Orchestrator** and **Implementation Agent** — participate in execution but do not receive delegated approval authority.

This ADR is **Approved**. The repository owner explicitly approved it on 2026-12-03. It is accepted repository governance and establishes the human authority, delegated review, attribution, evidence, and exception rules described below. Future substantive changes require a new ADR or an ADR update with fresh independent review and, where reserved authority is affected, renewed human approval.

## Constraints and decision drivers

- `AI_ATTRIBUTION.md` is owner-directed and requires exact model attribution and independent cross-model review for AI-drafted pull requests.
- Human authority over merge, deployment, policy ratification, security/legal tradeoffs, and delegated authority must remain non-waivable by agents.
- Evidence must remain auditable without placing secrets or private personal data in the repository.
- Process cost must remain proportionate so ordinary documentation and small fixes are not blocked.
- Reviewer/model availability can vary; the process must support an honest recorded limitation instead of a false approval claim.
- Existing ADR-001 and deployment evidence must not be rewritten or invalidated.

## Evidence and current state

**Verified facts:**

- `AI_ATTRIBUTION.md` exists and requires commit trailers and PR AI Participation fields.
- ADR-001 records deployment traceability and remains Proposed in its approval-relevant portions.
- The original PR #22 branch head `f697907af068daa5da13994dc9a260d8828a8499` contained three commits without AI attribution trailers.
- That original head is preserved on `backup/pr22-f697907-20261203`.
- The remediated PR #22 head is based on current `main` and adds ADR-002, an index/template, and governance instructions.

**Inference / assessment:**

- The absence of trailers and PR metadata creates a provenance gap, but it does not by itself prove that no AI participated.
- The governance model proposed below is inferred from the repository's existing attribution controls and owner directives; it is not yet human-approved.

**Unknown:**

- The exact model identities and tool surfaces that produced the three original PR #22 commits.
- Any historical human approval of the original governance text.

## Problems prevented

Adopting an explicit governance model is intended to prevent the following failure modes:

| Problem | Risk | Prevention |
| --- | --- | --- |
| Undocumented architectural decisions | Important technical choices become tribal knowledge, are hard to audit, and are silently reversed. | Consequential decisions require an ADR or an explicit ADR reference. |
| Authority ambiguity | Agents or contributors infer approval from silence, tool access, or prior drafts. | Human ownership and reserved authority are explicit; delegated limits are narrow and recorded. |
| Unreviewed AI-drafted changes | Model-generated work is merged without independent scrutiny or with false review claims. | Independent cross-model review is required for AI-drafted PRs and material AI-drafted artifacts. |
| Provenance gaps | Future maintainers cannot determine who or what produced a change. | Exact model attribution, evidence retention, and honest gap reporting are required. |
| Role confusion | Documentation, architecture, implementation, and review responsibilities blur together. | Role responsibilities and boundaries are defined, including non-delegable human decisions. |
| Emergency shortcuts becoming normal practice | Urgent fixes bypass governance without later accountability. | Emergency exceptions require time-bounded records, owner notification, and retrospective ADR/follow-up. |
| Documentation-only churn creating governance overhead | Minor editorial changes are treated as architectural decisions. | Documentation-only exceptions are narrowly defined and still require attribution where applicable. |

## Alternatives considered

| Alternative | Description | Reason not selected |
| --- | --- | --- |
| A. Informal governance in PR descriptions only | Rely on PR templates and reviewer judgment without ADRs or role definitions. | Too easy to lose context, omit authority boundaries, and create inconsistent review expectations. |
| B. AI agents may self-approve low-risk changes | Allow agents to merge or approve changes below an informal threshold. | Conflicts with human accountability. Risk classification is itself a judgment that requires clear human-owned rules and evidence. |
| C. Single-model review | Require review, but allow the same model or same model family instance to review its own draft. | Does not provide independent scrutiny; fails the cross-model independence requirement already established by `AI_ATTRIBUTION.md`. |
| D. Full ADR for every change | Require an ADR for all code, documentation, and configuration edits. | Excessive process cost. The governance model should distinguish consequential architectural decisions and substantial engineering work from routine or documentation-only changes. |
| E. Do nothing | Continue with the current attribution policy and case-by-case judgment. | Leaves authority boundaries, decision thresholds, exception handling, and role expectations implicit; does not address the observed provenance gap. |
| F. Selected approach: lightweight ADR governance with explicit roles and independent model review | Use ADRs for consequential decisions, define role boundaries, preserve human authority, and require cross-model review for AI-drafted work. | Balances auditability, safety, and delivery velocity while making provenance and accountability explicit. |

## Selected approach

The repository adopts a **proposed** governance model with the following elements:

1. **Architectural Decision Records (ADRs)** are the canonical record for consequential architectural decisions. ADRs are stored in `docs/adr/`, named with a stable numeric prefix, and use a thorough template-style structure.
2. **Human ownership is preserved.** AI systems may draft, analyze, implement, review, or recommend, but they do not own the repository, approve policy, accept risk, or merge on behalf of a human unless an explicit human-operated process does so.
3. **Roles are explicit and bounded.** Documentation Steward, Owner Review and Approval Delegate, Principal Systems Architect, Orchestrator, and Implementation Agent responsibilities are defined below. Delegated authority is narrow, written, and revocable.
4. **Independent model review is required** for AI-drafted pull requests and should be used for other material AI-drafted governance artifacts when practical. The reviewing model must be different from the drafting model.
5. **Evidence is retained.** Attribution, review records, commit SHAs, ADR references, validation evidence, and known provenance gaps are preserved in-repository or in linked GitHub artifacts.
6. **Exceptions are explicit.** Emergency, documentation-only, and retrospective ADR cases are allowed only under the constraints defined in this ADR.

## Human ownership and reserved authority

The repository owner (human) retains final authority and accountability. The following decisions are **reserved** and may not be delegated to an AI model, agent, workflow, or automated review:

- Approving or ratifying this ADR or any subsequent governance policy.
- Accepting legal, security, privacy, compliance, or production-risk tradeoffs on behalf of the project.
- Merging, releasing, deploying, promoting, rolling back, or changing production aliases/DNS/settings, except through an explicitly human-approved and human-operated action. *(Amended 2026-12-28: [ADR-003](ADR-003-ai-author-merge-after-independent-approval.md) lets the authoring AI merge its own pull request, and so trigger the automatic production deployment, after a different-model reviewer approves the final head with no blocking findings. The rest of this item is unchanged.)*
- Granting, expanding, or revoking delegated authority.
- Overruling a required review, waiving attribution/provenance requirements, or declaring an emergency exception closed.
- Approving access to secrets, credentials, external accounts, or privileged infrastructure.
- Resolving conflicts between ADRs, policy documents, or role instructions when the resolution changes repository governance.

AI participation supplements human accountability. It does not transfer legal, organizational, or operational responsibility to any model or tool.

## Delegated owner-review limits

An **Owner Review and Approval Delegate** role may exist only when explicitly designated by the repository owner in a durable recorded form (for example, an approved ADR, repository governance document, or owner-authored GitHub record). A delegated acceptance review may be performed by a human or by a distinctly identified model subagent, but a model delegate is advisory: it can approve or request changes only for non-reserved acceptance criteria inside the recorded delegation. It never becomes the human owner, exercises reserved authority, waives controls, or authorizes merge, production publication, or policy ratification.

A delegate may, only within the written scope of delegation:

- Review routine, non-consequential changes for completeness, clarity, and adherence to approved policy.
- Confirm that required evidence, attribution, and cross-model review fields are present.
- Request changes, approve implementation details already permitted by approved ADRs, or recommend merge readiness for non-reserved changes.
- Enforce documented checklists and validation criteria.

A delegate must not:

- Approve a new or superseding ADR on behalf of the owner unless the owner has explicitly granted that specific authority in writing.
- Waive reserved-authority decisions listed in the reserved-authority section.
- Self-approve changes that exceed the delegated scope or where independence/conflict-of-interest controls apply.
- Treat AI review as a substitute for required human approval.

All delegated actions must identify the delegating owner authority, scope, date, and evidence location. Delegation is revocable at any time by the repository owner.

## Principal Systems Architect responsibilities

The **Principal Systems Architect** is responsible for technical coherence and architectural risk management. This role may be filled by a human or an AI agent, but AI occupants remain advisory and cannot exercise reserved human authority.

Responsibilities:

- Identify consequential architectural decisions and require ADR coverage.
- Define system boundaries, interfaces, invariants, quality attributes, and migration/rollback considerations.
- Evaluate alternatives, tradeoffs, risks, and long-term maintenance costs.
- Review proposed designs for consistency with existing ADRs, security posture, operability, and evidence requirements.
- Escalate decisions that require human owner approval or exceed delegated authority.
- Ensure substantial engineering work has an implementation plan, validation strategy, and rollback or containment path where appropriate.

Non-responsibilities:

- Unilateral approval of governance policy.
- Bypassing attribution, review, or evidence requirements.
- Declaring production readiness without required human and validation gates.

## Documentation Steward responsibilities

The **Documentation Steward** maintains decision records and governance documentation quality. For this ADR, the Documentation Steward drafts documentation only and does not approve policy.

Responsibilities:

- Draft and maintain ADRs, ADR indexes/templates, and governance documentation in clear, professional Markdown.
- Preserve factual accuracy, cross-references, dates, status, and change history.
- Record provenance gaps honestly; never fabricate authorship, approval, review, or evidence.
- Ensure AI attribution metadata is present where required by `AI_ATTRIBUTION.md`.
- Keep documentation scoped: documentation-only changes should not silently alter policy meaning.
- Flag when a draft requires human owner approval, cross-model review, or architectural input.

Non-responsibilities:

- Claiming human approval or ratification.
- Modifying code, runtime configuration, or production systems as part of a documentation-only task.
- Making architectural decisions beyond documenting options and recording decisions approved through the proper authority.

## Orchestrator responsibilities

The **Orchestrator** coordinates work across roles and agents. The Orchestrator may be a human or an AI agent operating under human-owned constraints.

Responsibilities:

- Decompose work into scoped tasks with clear acceptance criteria, owners, and dependencies.
- Assign tasks to appropriate roles: Documentation Steward, Principal Systems Architect, Implementation Agent, or reviewer.
- Ensure required ADRs, reviews, validations, and attribution records are planned before merge or release.
- Prevent role boundary violations, especially self-approval, undocumented scope expansion, and missing evidence.
- Escalate blockers, authority conflicts, or missing approvals to the repository owner or designated delegate.

Non-responsibilities:

- Granting reserved approvals.
- Treating agent consensus as human approval.
- Hiding failed validation, unresolved review comments, or provenance gaps to maintain schedule.

## Implementation Agent responsibilities

An **Implementation Agent** performs scoped technical or documentation changes as assigned. Implementation Agents may be human or AI.

Responsibilities:

- Follow the approved task scope, relevant ADRs, and repository instructions.
- Preserve existing human work and avoid destructive actions outside scope.
- Provide evidence for changes: tests, validation output, diffs, screenshots, or rationale as appropriate.
- Include required AI attribution for AI-authored commits and material AI-drafted artifacts.
- Surface risks, ambiguities, and missing prerequisites before making consequential assumptions.
- Hand off work for independent review; do not mark own work as independently reviewed.

Non-responsibilities:

- Approving own PR for merge when independent or human approval is required.
- Expanding scope into unrelated refactors, policy changes, or production actions without authorization.
- Inventing provenance, test results, approvals, or model identities.

## Independent model review

Independent model review is a governance control, not a substitute for human accountability.

### Requirement

- Every AI-drafted pull request must comply with `AI_ATTRIBUTION.md`, including a different reviewing model before merge.
- Material AI-drafted governance artifacts, including ADRs, should receive independent cross-model review before human ratification or merge when tool access and workflow permit.
- The reviewing model must review the current head commit/SHA being considered. Any material change after review invalidates that review.

### Independence criteria

A review is independent only when:

- The reviewing model is a different underlying model identity from the drafting model. Separate sessions, prompts, personas, agents, or reasoning-effort settings using the same underlying model do not qualify.
- The owner-review and principal-architect review agents must use distinct underlying model identities from each other and from the implementation model; the documentation steward must not serve as either independent review role for the same artifact.
- The reviewer has access to the relevant diff/artifact and required context.
- The reviewer identifies itself with the exact model name/version exposed to it, or the most specific available identifier with an explicit unavailability note.
- The review states whether it found blocking issues, non-blocking concerns, or no objections based on the reviewed scope.

### Scope and limits

- Independent model review evaluates clarity, consistency, risk, evidence, and policy compliance within the reviewed artifact.
- It does not constitute human approval, legal review, security certification, or production authorization.
- Disagreements between models must be recorded and escalated to the Principal Systems Architect or repository owner as appropriate.

## Evidence retention and attribution

Evidence must be sufficient for a future maintainer to understand what changed, why it changed, who/what contributed, and what was validated.

### Required evidence

- **ADRs:** status, date, decision owners, context, alternatives, decision, consequences, validation, and change history.
- **AI attribution:** follow `AI_ATTRIBUTION.md` for commits, PRs, issues, releases, reviews, ADRs, and other material AI-drafted artifacts.
- **Reviews:** record reviewing model, reviewed SHA, date, and outcome for AI cross-model reviews; record human reviewer identity/role where applicable.
- **Validation:** retain commands, test reports, screenshots, logs, or checklists appropriate to the change.
- **Exceptions:** retain owner authorization, scope, time limit, and follow-up record for emergency exceptions.

### Provenance gap handling

Known provenance gaps must be reported plainly and preserved. For the original PR #22 remediation context, the branch head `f697907af068daa5da13994dc9a260d8828a8499` had no AI commit trailers. That original head is preserved on `backup/pr22-f697907-20261203`. The provenance of those three original commits remains an evidence gap unless later records establish it. This ADR does not fabricate original authorship, model participation, reviewer identity, or human approval for those commits.

### Retention location

Evidence should live in the nearest durable, reviewable location: Git commit trailers, PR bodies/comments/reviews, ADRs, release records, issue comments, or checked-in evidence artifacts. Sensitive secrets, credentials, and private personal data must not be copied into repository evidence.

## Definition of consequential architectural decisions

A decision is **consequential** when it materially affects one or more of the following and therefore requires an ADR, an ADR update, or an explicit reference to an existing ADR:

- **System boundaries or interfaces:** public APIs, service contracts, event schemas, data models, integration boundaries, or cross-component dependencies.
- **Security, privacy, or compliance posture:** authentication, authorization, secrets handling, data retention, auditability, or regulatory controls.
- **Operational behavior:** deployment strategy, observability, rollback/recovery, availability, performance budgets, or incident response expectations.
- **Governance and authority:** approval rules, role responsibilities, attribution requirements, review gates, or exception handling.
- **Long-lived maintenance cost:** technology adoption/replacement, major dependency strategy, migration path, or irreversible data/process changes.
- **Risk acceptance:** choosing to defer, tolerate, or transfer a material technical risk.

Routine bug fixes, copy edits, formatting, or localized refactors are not consequential by themselves unless they change one of the above.

## Definition of substantial engineering work

This section is the canonical definition. `AGENTS.md` and `docs/adr/README.md` may summarize it for operational use, but this ADR controls any conflict.

**Substantial engineering work** is work that has meaningful implementation, review, or operational risk, even if it does not create a new architectural direction. It ordinarily requires scoped planning, validation evidence, and independent review appropriate to the risk.

Work is substantial when it meets any of these criteria:

- Touches production behavior, deployment, security, data integrity, or user-facing workflows.
- Spans multiple components, services, packages, or operational systems.
- Requires migration, backfill, compatibility handling, or rollback planning.
- Introduces or changes automated gates, CI/CD behavior, or release criteria.
- Is large enough that a reviewer cannot reasonably validate it without a test plan and structured evidence.
- Modifies governance, attribution, or review controls.

A small documentation typo fix is not substantial engineering work. A governance ADR, deployment workflow change, authentication change, or multi-file behavioral refactor generally is.

## Emergency exceptions

Emergency exceptions are permitted only to prevent or mitigate active harm, such as a security incident, data loss, outage, or legal/compliance exposure.

Requirements:

- **Human authorization:** a repository owner or explicitly delegated human authority must authorize the exception before or as soon as practicable during the emergency. If prior authorization is impossible, the responder must notify the owner at the earliest safe opportunity.
- **Minimum scope:** the change must be limited to the smallest action necessary to mitigate the emergency.
- **Expiration condition:** emergency authority ends when the stated incident condition is mitigated, when the recorded time limit expires, or when the authorized decision-maker withdraws it, whichever comes first.
- **Compensating controls:** use the narrowest access path, enable additional monitoring/audit logging where feasible, restrict deployment exposure, prepare rollback, and require a second reviewer or human confirmation where available.
- **Evidence:** record the incident, time, author/agent, model attribution if AI-assisted, commands/actions taken, affected systems, and rollback/containment status.
- **Time limit:** emergency status is temporary. A retrospective ADR or ADR update must be created within two business days, or within an owner-approved shorter/longer window explicitly recorded in the incident evidence.
- **No silent ratification:** emergency execution does not approve unrelated cleanup, redesign, or policy changes, waive attribution, or erase evidence.

## Documentation-only exceptions

Documentation-only exceptions allow limited process flexibility for changes that do not alter system behavior, policy meaning, or authority boundaries.

A change qualifies only when all are true:

- It edits documentation, comments, examples, formatting, or non-normative clarifications.
- It does not change code behavior, configuration semantics, security controls, deployment behavior, or governance requirements.
- It does not create, expand, or waive human approval authority.
- It does not conceal or rewrite provenance/evidence history.

Even documentation-only changes must:

- include AI attribution when AI materially drafted or changed the artifact;
- receive normal review appropriate to risk;
- avoid claiming approval or policy adoption that has not occurred;
- be escalated to a full ADR or governance review if the edit changes normative meaning.

## Retrospective ADRs

A retrospective ADR is required when a consequential architectural decision was implemented without an ADR, or when an emergency exception or undocumented historical change needs a durable record.

Retrospective ADR requirements:

- Clearly mark the ADR as retrospective in its context/status/history.
- Record the known decision date, implementation date, and evidence sources.
- Distinguish observed facts from inference.
- Preserve unknowns and provenance gaps; do not backfill missing authorship, approvals, or model versions.
- State the current operational impact, risks, and any required follow-up decisions.
- Link to superseding ADRs if the retrospective record is later replaced.

## Consequences and costs

### Positive consequences

- Creates an auditable trail for consequential decisions and AI-assisted contributions.
- Clarifies role boundaries and reduces accidental authority escalation.
- Improves review quality by requiring independent model scrutiny for AI-drafted work.
- Makes provenance gaps visible, reducing false confidence in incomplete records.

### Costs and tradeoffs

- Adds documentation and review overhead, especially for governance and architectural changes.
- Requires maintainers to classify decisions as consequential/substantial and to retain evidence.
- May slow emergency or exploratory work when governance artifacts are not prepared in advance.
- Cross-model review depends on tool availability, model access, and disciplined SHA tracking.

### Risks if ignored

- Governance becomes performative: documents exist but are bypassed.
- Review records become stale when PR heads change without re-review.
- Role labels may be used to imply authority that was never granted.

## Risks and mitigations

| Risk | Likelihood / impact | Mitigation or acceptance rationale | Owner |
|---|---|---|---|
| Governance is bypassed under delivery pressure | Medium / High | Make ADR/review evidence explicit in PR acceptance; require recorded limitations instead of false claims. | Repository owner / orchestrator |
| Review records become stale after head changes | Medium / High | Bind review to exact SHA; invalidate on material push and re-review. | Orchestrator |
| Role labels imply unauthorized authority | Medium / High | Reserve authority to the human owner and bound delegates in writing. | Repository owner |
| Process overhead discourages small fixes | Medium / Medium | Use the documentation-only and proportionate-review paths for genuinely editorial changes. | Orchestrator |
| Model identity is unavailable or restricted | Medium / Medium | Record the most specific exposed identifier and state the exact-version limitation; do not fabricate. | Reviewer / orchestrator |

## Security, privacy, accessibility, and operations

- **Security:** governance limits reduce unauthorized authority escalation and self-approval. No secrets, credentials, tokens, private keys, or participant data are introduced. Evidence must avoid sensitive material.
- **Privacy:** no participant data is collected or retained by this governance record. Provenance evidence must exclude private personal data.
- **Accessibility:** documentation should remain plain, structured Markdown; no participant-facing accessibility behavior is changed. If future governance affects accessibility workflow, update this ADR.
- **Operations:** operational effect is process overhead only. Existing deployment, rollback, and incident procedures remain governed by ADR-001 and repository policy.

## Follow-up actions

| Action | Owner | Due / trigger | Status |
|---|---|---|---|
| Human owner approves, amends, or rejects this ADR | Repository owner | Before treating governance as accepted | Complete — approved 2026-12-03 |
| Complete fresh independent owner-review and architect reviews of the final PR #22 head | Independent review agents | After the final substantive head exists | Recorded in PR #22 for the final head |
| Preserve the original PR #22 mapping and provenance gap | Documentation Steward | Completed with `backup/pr22-f697907-20261203` | Complete |
| Decide whether enforcement should move from text into CI/CODEOWNERS/branch protection | Repository owner | After human policy review | Open |

## Implementation and validation

This governance record is implemented by the PR #22 remediation commit recorded in the PR body and by the updated `AGENTS.md`, ADR index, and template. The exact reviewed SHA is deliberately recorded in the PR rather than hard-coded here, so later evidence updates do not invalidate the ADR text.

This ADR is ready for human review when all of the following are true:

- [ ] The file exists at `docs/adr/ADR-002-engineering-governance-model-review.md` and uses clear Markdown.
- [x] Status is explicit and no unapproved policy is claimed; status was **Proposed** during review and is **Approved** after the owner's 2026-12-03 approval.
- [ ] The document covers context, constraints, evidence, problems, alternatives including doing nothing, selected approach, all required role responsibilities, independent model review, evidence retention/attribution, definitions, exceptions, retrospective ADRs, consequences/costs, risks, follow-up actions, validation criteria, and reconsideration/supersession.
- [ ] The record follows the repository ADR template's required fields and section coverage or records a deliberate deviation.
- [ ] The PR #22 provenance gap is stated exactly as an evidence gap: branch head `f697907af068daa5da13994dc9a260d8828a8499` had no AI commit trailers; provenance of those three original commits remains an evidence gap unless later records establish it; no original authorship is fabricated.
- [ ] The change-history table includes this remediation draft record.
- [ ] AI attribution is present and does not invent an unavailable exact model version.
- [ ] Cross-model review for this AI-drafted artifact is recorded before merge, if the artifact is included in an AI-drafted PR.
- [x] A human repository owner explicitly accepted this ADR on 2026-12-03.

## Reconsideration and supersession

This ADR should be reconsidered when any of the following occur:

- The repository owner approves a different governance structure or role model.
- `AI_ATTRIBUTION.md` changes in a way that conflicts with or supersedes review/attribution requirements here.
- The team adopts an ADR index/template that requires structural changes to ADR records.
- Tooling makes evidence capture, cross-model review, or SHA tracking materially easier or stricter.
- An incident, audit, or retrospective shows that the defined roles, exceptions, or evidence rules are insufficient.

Supersession process:

1. Draft a new ADR that references `ADR-002` and states what is being superseded.
2. Preserve this file in `docs/adr/` as historical record; do not delete accepted history.
3. Update status fields and cross-references so readers can identify the current governing ADR.
4. Obtain required human owner approval before treating the superseding ADR as accepted policy.
5. If only part of this ADR changes, record whether the new ADR supersedes all of ADR-002 or only specific sections.

## Template conformance and deliberate deviations

This record uses the repository template's required substance. It records these deliberate presentation deviations:

- Narrative section names are retained where they communicate governance roles more precisely than the generic template names.
- The change-history table is placed near the top so the remediation/provenance context is immediately visible; template's usual placement is at the end.
- The implementation commit SHA is recorded in PR #22 rather than hard-coded in the ADR, so evidence updates do not invalidate the governance text.
- Some sections combine related template topics (for example evidence/attribution and risks/follow-up) to avoid duplicative governance language.

---

*End of ADR-002. Approved by the repository owner on 2026-12-03.*
