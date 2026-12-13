---
name: route-sdlc-reviews
description: Route proportionate independent SDLC review by artifact, risk, capability, independence, and stable batch boundary. Use when a run or milestone requires deciding whether review is due, selecting its single final reviewer, preparing a review packet, or closing blocking findings. Do not invoke merely because an implementation task or local commit finished.
---

# Route SDLC Reviews

Design the route by which work becomes trustworthy. Treat a review procedure (such as an optional `code-review` skill when installed) as one selectable method inside a larger review topology, not as the topology itself.

## Establish the Review Contract

Record these choices for the run or milestone:

1. Goal, definition of done, and canonical task/spec sources.
2. Exact artifact unit: commit, diff, tree, build, migration set, schema, runtime deployment, or evidence bundle.
3. Risk classes and the review depth required for each.
4. Required reviewer capabilities and the effective model-registry snapshot.
5. Independence requirements and conflicts of interest.
6. Review cadence, batch boundaries, and escalation triggers.
7. Verification budget and explicitly deferred hardening.
8. Human approval gates that review cannot grant.

Keep routing configurable. Map current models to reviewer capability classes in the run contract and your team's maintained model-capability registry. Select one independent final reviewer for one stable artifact; procedures or evidence sources may be multiple, but they do not justify a chain of final reviewers.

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
4. Re-review only a blocking remediation that materially changes executable behavior, security, schema, migration, or public contract covered by the prior verdict.
5. Treat docs, progress, format, and metadata-only deltas that do not alter executable or generated runtime artifacts through semantic diff or parser evidence, without opening a new formal review.

Create a batch around a meaningful boundary, such as one workflow, schema slice, UI surface family, import stage, or release milestone. A good batch:

- has a common spec or acceptance boundary;
- can be pinned to one exact artifact identity;
- is small enough for the reviewer to understand completely;
- is large enough to expose integration effects;
- is not being mutated while review is in progress.

Split a batch when it mixes unrelated domains, exceeds reviewer context, has different risk/authority needs, or would hide which task caused a finding. Do not wait until the entire project is one unreviewable diff.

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
4. Use the lowest-cost eligible routine reviewer for ordinary coherent artifacts.
5. Use a high-risk reviewer for security, authority, migration, reconciliation, financial, data-loss, or cross-cutting release artifacts.
6. Use a browser/vision-capable reviewer for visual or interaction acceptance, in a fresh independent session when that model also participated in implementation or testing.
7. Choose the high-risk reviewer directly when risk requires it; do not run a routine reviewer first merely for confidence.
8. Respect the owner's explicit routing override.

Reviewer tiers may be expressed as capability classes rather than product names, for example:

- routine implementation reviewer;
- strong independent Spec/Standards reviewer;
- domain specialist;
- final integration and release-readiness reviewer.

Map actual models to these tiers in the run contract. Do not hardcode today's model availability into the reusable skill.

Use the single model inventory and evidence-based selection policy in `operate-agentic-sdlc` (Route Deterministically First). Match reviewer capability to risk; registry preferences are defaults, not fixed author/reviewer model pairs. Preserve user choice and reviewer independence. Provider and exact rendered model must be verified separately before claiming identity. A Supervisor or decision-authority pass never satisfies reviewer independence.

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

Start with relevant changed paths, applicable contracts and acceptance evidence, not the entire project history or a request to read all documents. Expand only where dependencies or risks require it. For an initial independent review, do not lead the reviewer with the worker's conclusion. Worker notes may be supplied as untrusted context or omitted when the reviewer can inspect the artifact directly. For a re-review, include the exact prior findings and changed artifact, keeping the review scoped to affected behavior.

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

Reject findings that invent requirements, contradict an owner-approved deferral, or demand disproportionate hardening without showing an accepted risk contract. Record the reason for rejection rather than silently dropping the finding.

## Close the Finding Loop

For each accepted finding:

1. Assign an owner and target batch.
2. Fix within the original scope or escalate a product decision.
3. Produce proportionate focused evidence.
4. Re-review the affected seam only when the remediation materially invalidated its verdict.
5. Invalidate only review evidence materially affected by the change.
6. Update the durable run checkpoint and canonical task source.

Do not repeatedly send unchanged work through review. Do not mark a finding resolved based only on the worker's assertion.

## Run the Required Final Review

Pin the combined artifact and review across task boundaries. Confirm:

- every accepted capability is implemented, explicitly deferred, or rejected by the owner;
- shared models, routes, schema, UI, docs, and runtime behavior agree;
- task-level fixes did not reintroduce another task's defect;
- required focused and milestone gates apply to this exact artifact;
- deploy, live verification, backup/restore, and rollback states are stated as true, false, or unknown;
- open risks and human decisions are visible;
- task completion actually composes into goal completion.

The final reviewer should reuse trustworthy exact-artifact evidence rather than rerun every task check without reason. Rerun evidence when identity changed, coverage is missing, the prior reviewer lacked independence, or the integration itself creates new risk. Do not follow a completed routine review with a high-risk review unless new evidence changes the risk class; when that happens, invalidate the routine verdict and use the high-risk reviewer as the single final verdict for the new artifact.

## Report the Review State

Keep review state resumable across sessions. Record batch identity, reviewer role/model, procedure, verdict, findings, dispositions, evidence, invalidated reviews, and the next review trigger.

End each review milestone with a truthful matrix: implementation, focused verification, independent review, integration review, deploy, live verification, residual risk, and rollback readiness. Never hide false or unknown states behind an overall PASS.
