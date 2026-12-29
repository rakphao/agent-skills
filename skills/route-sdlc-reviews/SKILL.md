---
name: route-sdlc-reviews
description: Decide when independent SDLC review is due, who can review a stable artifact and how to close findings. Use for requested or required plan reviews, material design risks, implementation batches and release gates. Ordinary ticket drafting and routine commits do not trigger formal review.
---

# Route SDLC Reviews

Use a review procedure such as `code-review` when it fits the evidence needed. Keep the decision to request independent review separate from routine planning and testing.

## Decide Whether a Plan Needs Review

Leave ordinary sizing, sequencing and dependency checks to the planner. When the user or policy requires review, or a decision could lock in an unsafe dependency, pin the relevant draft and ask an independent reviewer a specific question. For example, can a migration retire the old data path before all readers move?

Check only the relevant assumptions, missing acceptance evidence, ordering and recovery. Identify the decision or dependent work at risk. Allow unaffected work to proceed. Plan approval covers the design alone. Implementation and release still need their own applicable evidence.

## Establish the Review Contract

Reuse the run or milestone contract. Record missing decisions once.

1. Goal, definition of done, and canonical task/spec sources.
2. Exact artifact unit: commit, diff, tree, build, migration set, schema, runtime deployment, or evidence bundle.
3. Risk classes and the review depth required for each.
4. Required reviewer capabilities and the effective model-registry snapshot.
5. Independence requirements and conflicts of interest.
6. Review cadence, batch boundaries, and escalation triggers.
7. Verification budget and explicitly deferred hardening.
8. Human approval gates that review cannot grant.

Assign one independent final reviewer to each coherent artifact. An authorized worker or domain lead may request review, fix findings and return for a decision directly. Preserve the reviewer's original verdict and evidence for the Coordinator to verify at settlement. Escalate unresolved risk, scope changes and authority decisions. Routing a request never confers approval rights.

## Separate Review Levels

Distinguish these levels deliberately:

- **Worker self-check:** optional implementation hygiene owned by the worker. It is not an independent review or a review trigger.
- **Independent final review:** inspect one stable task, batch, milestone, or release artifact without relying on the worker's conclusion.
- **Specialist procedure:** inspect evidence requiring UI, database, migration, authorization, ETL, financial, accessibility, or operational competence. It may be part of the selected final review rather than a second reviewer.
- **Human approval:** authorizes gated actions or product decisions. No agent review substitutes for it.

Do not promote self-review into independent review merely because a different prompt or session was used by the same worker context.

## Review Stable Artifacts, Not Every Task

Default cadence:

1. Use focused verification while implementation is moving; do not open formal review per endpoint, slice, local commit, or worker cycle.
2. When policy requires review, pin one coherent stable artifact and select one independent final reviewer.
3. Review a high-risk artifact or shared contract at its stable boundary when delaying it could contaminate dependent work.
4. Reopen the affected review when a change, new risk or missing evidence invalidates its conclusion. Include interactions with shared dependencies.
5. For documentation, formatting or metadata changes, use a semantic diff or parser check when behavior, requirements, generated artifacts and security remain unchanged.

Create a batch around a meaningful boundary, such as one workflow, schema slice, UI surface family, import stage, or release milestone. A good batch:

- has a common spec or acceptance boundary;
- can be pinned to one exact artifact identity;
- is small enough for the reviewer to understand completely;
- is large enough to expose integration effects;
- is not being mutated while review is in progress.

Split batches when unrelated domains, different authority or risk, or excessive context would obscure a finding's impact. Map evidence to affected tickets. A shared release check can cover many tickets without becoming a repeated prerequisite for every independent outcome.

## Trigger Review by Risk

Do not defer review to the next wave when work changes:

- destructive or irreversible data behavior;
- database migration, ETL, reconciliation, or Cutover semantics;
- authorization, access boundaries, credentials, or sensitive data handling;
- concurrency, transaction, recovery, or rollback behavior;
- financial formulas or other owner-controlled business rules;
- a shared interface on which several pending tasks depend.

Use proportionate review. Immediate review does not automatically require a broad security audit, exhaustive test suite, or post-Cutover hardening that the owner has deferred.

## Select One Final Reviewer

Choose by capability and independence before price or brand:

1. Match the review domain and required reasoning depth.
2. Exclude any session that authored the implementation, binding decision, or supervisor conclusion under review.
3. Match context capacity and runtime/tool access to the batch.
4. Honor the user's reviewer and fallback order among qualified independent reviewers. Where the choice is open, weigh time and cost to a reliable verdict, including retries and rework.
5. Use a high-risk reviewer for security, authority, migration, reconciliation, financial, data-loss, or cross-cutting release artifacts.
6. Use a browser/vision-capable reviewer for visual or interaction acceptance, in a fresh independent session when that model also participated in implementation or testing.
7. Choose the required capability directly. Avoid a preliminary review that adds no distinct evidence.

Use the run's model inventory and selection policy from `operate-agentic-sdlc` when available. Verify provider and exact rendered model separately before claiming identity. A Supervisor or decision-authority pass never satisfies reviewer independence.

An owner-prioritized reviewer remains the first route when its orchestration adapter rejects launch flags. Diagnose that adapter and try a bounded provider-supported launch of the same model before declaring the provider unavailable. Keep adapter, authentication, quota, and inference evidence separate; use the owner's sequential fallback only after the applicable route is proven unusable. Do not spend on additional reviewers merely to work around an unexamined launcher limitation. Respect a required visible session surface for probes and reviews alike.

The Supervisor must monitor the selected reviewer through meaningful progress and result settlement, including visible provider-session activity when orchestration status is stale. A finished review with blocking findings requires a recorded remediation owner and next check, or an explicit external/human blocker. Receiving a report alone does not finish supervision of the finding loop.

## Build the Review Packet

Send a reviewer a self-contained packet containing:

- review purpose, level, and expected verdict;
- exact artifact identity and fixed comparison point;
- included tasks and explicitly excluded scope;
- canonical spec, decisions, standards, and acceptance criteria;
- relevant changed files, schema, routes, or runtime surfaces;
- commands and evidence already produced, with failures and unknowns preserved;
- known human gates and owner-approved deferrals;
- requested output format, severity model, and word/time budget.

Send references to the relevant contracts, changed paths and evidence. Let the reviewer inspect the pinned artifact and expand along dependencies. Keep the initial assessment independent of the author's conclusion. For follow-up, supply the original finding, the delta since review, affected contracts and fresh evidence.

Never send secrets, credentials, PII, or uncontrolled production data in a review packet.

## Select a Review Procedure

Choose procedures that match the artifact:

- Use a code-review procedure (or an optional `code-review` skill if installed) for a pinned Git diff requiring separate Spec and Standards inspection.
- Use a domain-model review for terminology, ownership, invariants, and aggregate boundaries.
- Use a database/runtime review for schema truth, migration behavior, ETL, restore, or Cutover evidence.
- Use UI inspection for visual, responsive, accessibility, interaction, and reference-parity acceptance.
- Use release-readiness review for combined gates, deployment evidence, residual risk, and rollback.

A batch may need more than one procedure or evidence source, but has one final reviewer. Do not force all evidence through a code-diff review when the acceptance criterion lives in a browser, database, deployed runtime, or operational rehearsal.

## Preserve Independent Findings

Require each finding to state:

- severity and affected acceptance criterion;
- exact artifact and evidence location;
- observed behavior or contradiction;
- why it matters within approved scope;
- smallest acceptable disposition when appropriate.

Keep Spec and Standards findings distinguishable. Do not erase disagreement by averaging reviewer opinions or reranking without evidence. A coordinator may deduplicate identical findings, but must preserve materially different reasoning.

Classify a finding as blocking when it prevents acceptance, violates a required safeguard or leaves a material risk unresolved. State exactly which outcomes depend on it. Track optional improvements separately. Explain rejected or deferred findings and retain any required approval. Never defer a required check just to close a ticket.

## Close the Finding Loop

To avoid turning the Supervisor into a message-relay bottleneck during multi-worker runs:

- **Pre-review self-check (1 pass):** Before handing off to an independent reviewer, the author inspects their own `git diff` against the spec, removes stray debug artifacts, and runs focused tests/lint. This reduces ping-pong rounds while never substituting for blind review.
- **Direct `Author <-> Reviewer` closed loop (max 2 rounds):** The Supervisor assigns one read-only Reviewer up front (authors never pick their own reviewer). Exchange findings by reference via a single file (e.g., `REVIEW.md`) grouped into blocking vs optional items. Cap direct fix-and-recheck rounds at 2; escalate unresolved blockers or disagreements to the Supervisor immediately.
- **Pinned return evidence:** Only accept completion back to the Supervisor with (1) the final reviewed `commit SHA` (subsequent edits invalidate the verdict), (2) the Reviewer's own `PASS` verdict or `REVIEW.md`, and (3) test results for that exact commit. The Supervisor then runs the post-merge integration gate and triggers one final cross-runtime blind review for high-risk or stable batches.

For each accepted finding:

1. Assign an owner and target batch.
2. Fix within the original scope or escalate a product decision.
3. Produce proportionate focused evidence.
4. Confirm the resolution with the required evidence. When an independent verdict was invalidated, return the affected behavior and dependencies to the designated reviewer. Preserve unaffected results with their original identity.
5. Update the canonical task and checkpoint with the reviewer’s verdict, remaining blockers and evidence. Settle unaffected tickets when their own criteria pass. Keep shared and release gates open until proven.

Avoid resubmitting an unchanged artifact without new evidence. A worker assertion alone cannot close a finding.

## Run the Required Final Review

When a combined review is required, pin the integrated artifact and check the following across task boundaries.

- every accepted capability is implemented, explicitly deferred, or rejected by the owner;
- shared models, routes, schema, UI, docs, and runtime behavior agree;
- task-level fixes did not reintroduce another task's defect;
- required focused and milestone gates apply to this exact artifact;
- deploy, live verification, backup/restore, and rollback states are stated as true, false, or unknown;
- open risks and human decisions are visible;
- task completion actually composes into goal completion.

Reuse trustworthy evidence after checking that its inputs, coverage, environment and independence still apply to the integrated artifact. Verify changed behavior and new interactions. Expand the scope when impact is uncertain or a required broader gate is due. If new evidence raises the risk class, supersede the affected verdict with the required high-risk review.

## Report the Review State

Keep review state resumable across sessions. Record batch identity, reviewer role/model, procedure, verdict, findings, dispositions, evidence, invalidated reviews, and the next review trigger.

End each review milestone with a truthful matrix: implementation, focused verification, independent review, integration review, deploy, live verification, residual risk, and rollback readiness. Never hide false or unknown states behind an overall PASS.
