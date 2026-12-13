---
name: operate-agentic-sdlc
description: Operate resumable agentic SDLC work through deterministic-first execution, capability and cost routing, bounded task dispatch, failure-based escalation, recovery, and verified closeout. Use when a goal needs coordinated workers, durable task state, dynamic model selection, or supervision across tasks or sessions. Do not use for a simple one-shot delegation or an unsupervised ownership handoff.
---

# Operate Agentic SDLC

Run agentic SDLC work as a resumable operation whose state survives any individual agent. Drive the stated goal to its real definition of done; do not confuse dispatched tasks, worker completion reports, or green partial checks with goal completion.

A **wave** is a planning and review boundary, not a worker count. One worker may complete related slices sequentially without restarting its context.

## Choose Worker Count by Net Benefit

Default to one continuing implementation worker, especially when work is not urgent or shares code and decisions. Parallelize only independently useful work with clear ownership when saved time or specialist capability outweighs repeated context loading, handoffs, and integration. Ticket count and available slots are not reasons to create workers; idle capacity is acceptable.

Reuse the same worker for related milestones while context remains adequate. Checkpoint at stable boundaries; rescope or transfer when context loss, headroom, or observed failures warrant it. A fresh independent reviewer remains required when the risk contract calls for one.

## Keep Roles Separate From Products

Treat these as logical roles. Assign them to whichever agents and tools suit the run:

- **Supervisor** owns the goal, acceptance boundary, escalation, and truthful status to the human.
- **Coordinator** maintains task state, dependencies, routing inputs, integration, and completion accounting.
- **Watchdog/Monitor** observes liveness and progress, detects stalls, and triggers the documented recovery path. It does not invent product decisions.
- **Orchestrator** is the mechanism that creates, observes, communicates with, and settles worker sessions. Examples include Orca and tmux-based workflows.
- **Worker/Subagent** executes one bounded task with explicit ownership and stop conditions.
- **Reviewer** independently checks the exact artifact against its assigned Spec, Standards, or risk boundary.

One agent may hold Supervisor and Coordinator roles, but the run must not depend on that process remaining alive. Use exactly one active Coordinator for a run at a time. A replacement Coordinator assumes the same logical role from durable state. The orchestrator executes lifecycle operations; it does not become an LLM role or make product decisions.

Agents and tools are adapters, not roles. Use the selection policy below to match capability, tools, risk, independence and context; compare cost where evidence supports it, rather than routing by a fixed model hierarchy.

## Choose the Continuity Profile

Default to **resumable**:

- Persist state outside chat context.
- Accept that work may pause if the active Coordinator dies.
- Let a new session inspect and resume without losing decisions or duplicating work.

Use **auto-recovering** only when the run genuinely requires unattended restart:

- Add an external watchdog that can detect Coordinator loss and start a replacement.
- Add lease, generation, or fencing controls when needed to prevent two Coordinators from dispatching simultaneously.
- Keep this extra machinery out of ordinary runs.

Do not describe resumable work as highly available. The guarantee is recoverability unless external automation provides restart.

## Establish the Run Contract

Before dispatch, record:

1. Goal and concrete definition of done.
2. Canonical task source: GitHub Issues, Plane, Markdown, or another single authority.
3. Orchestration backend and continuity profile.
4. Task dependencies, ownership boundaries, and chosen concurrency with its net benefit. Backend capacity is a ceiling, not a utilization target.
5. Effective model registry snapshot, routing budget, and reviewer trigger.
6. Risk class, acceptance criteria, and verification budget per task.
7. Poll, stall, retry, and escalation thresholds appropriate to task duration.
8. Human approval gates and forbidden actions, including push, DB mutation, deploy, and destructive operations.
9. Checkpoint location and replacement-Coordinator procedure.

If task mirrors exist on multiple platforms, nominate one canonical source and reconcile the mirrors at milestones. Never let two task boards silently become competing truth.

## Route Deterministically First

Use the orchestration backend for Run, Task, Dispatch, worktree, lifecycle, state, retry, and artifact bookkeeping. Execute deterministic discovery, inventory, tests, parsers, and validators through scripts or runners. Use an LLM only for classification, interpretation, decisions, or mutation that cannot be expressed reliably as a deterministic operation.

Treat this escalation ladder as selectable policy, not a mandatory pipeline:

- **L0 deterministic:** orchestrator, scripts, CI, and test runners;
- **L1 cheap cognition:** classification, task cards, evidence bookkeeping, test-result triage, source discovery, and bounded low-risk work;
- **L2 implementation:** vertical slices, features, bugs, and refactors;
- **L3 difficult agentic/rescue:** diagnosis, nondeterministic failures, integration ambiguity, and replacement work;
- **L4 decision authority:** ambiguous acceptance, architecture, cross-cutting decisions, and authority-bound blockers;
- **L5 high-risk independent assurance:** review of security, authority, migration, reconciliation, financial, data-loss, or cross-cutting release artifacts.

Tasks may enter at any level. Do not add a coordinator, supervisor, tester, or reviewer that does not create distinct value.

Before dispatch, record required capabilities, risk flags, tool/runtime needs, mutable ownership, context estimate, cost ceiling, failure budget, and review trigger in the task packet. Compare suitable available candidates using the evidence and user selection policy below; mark unknown costs rather than inventing a ranking. Record both the requested selector and provider-rendered exact model in the run checkpoint; a launcher receipt alone is insufficient.

Use a single maintained model inventory (such as a repository model-capabilities manifest or an explicitly configured run registry). Keep model names, evidence, cost estimates and limitations there, not duplicated in project rules or skills. Preferred routes are defaults, not exclusive allowlists. Honor an explicit user selection within required capability, independence and safety constraints. A missing entry is an evidence gap, not automatic rejection: verify actual model/tool availability and use a bounded trial with proportionate checks when appropriate, recording uncertainty in the run rather than inventing eligibility or cost superiority. If suitability for a required high-risk role cannot be established, surface that specific gap. Reuse verified routing evidence for unchanged runtime/config; resolve it again when identity or availability changes.

## Persist a Minimal Checkpoint

Keep a durable checkpoint in the canonical task system or a tracked/ignored run file appropriate to the repo. Update it after every dispatch, material decision, worker result, review verdict, commit, production mutation, human approval, recovery, and milestone.

Record at least:

- run ID, goal, continuity profile, and definition of done;
- current branch, workspace, commit, and relevant artifact identity;
- task statuses: pending, running, review, blocked, complete;
- worker/session identity, task ownership, start time, and last meaningful progress;
- dependencies, decisions, approvals, verification evidence, and residual risks;
- chosen concurrency, ready queue, active assignments and mutable-path integration owner;
- exact next action and actions that remain forbidden.

Do not store secrets, credentials, PII, or raw production data. Treat the checkpoint as an index: after recovery, verify claims against code, tests, task source, DB, or runtime before acting.

## Size Work and Minimize Dispatch Context

Separate task boundaries from session boundaries. Admit work with a clear outcome, coherent ownership, testable acceptance and sufficient context headroom. Related implementation, focused tests and documentation may stay with one worker; separate pages, layers or tickets do not inherently require separate sessions.

Send each worker only:

- the observable outcome, acceptance criteria and exclusions;
- exact task/artifact identity and relevant code/test/doc starting paths;
- shared interface contracts and binding decisions needed for this task;
- owned files, dependencies, integration owner and collision boundaries;
- focused verification, result format, stop/escalation and authority limits.

Default to a fresh task-specific packet rather than inherited full conversation history. The coordinator holds broad project context; workers expand reading only along dependencies actually needed. Do not ask every worker to read the whole codebase, backlog or all documents. Required instructions for the selected scope still apply and must be read completely; this is not permission to replace them with a coordinator summary.

Within a continuing context, reuse fully read instructions and verified facts when unchanged. After recovery, use the checkpoint to locate relevant sources and reread any required material no longer available or whose identity changed. Context estimates are signals for rescoping, not fixed model-specific token allowances.

Split when ownership, independent outcomes or headroom make it useful. For shared mutable files, prefer sequential ownership transfer; choose isolated branches or bounded patches only when parallel speedup justifies merge cost. Never write the same physical file concurrently. Inspect existing workers and pending results before starting replacements. Record task/dependency state before treating work as running, and use the backend's structured follow-up mechanism when reusing a worker.

Use one writer for an owned mutable seam. Escalate an implementation Dispatch to the difficult-agentic/rescue route when any configured trigger fires: context/token limit; the same failure signature twice; two unsuccessful implementation cycles; a hypothesis loop without new evidence; scope drift; nondeterministic or integration failure; or expansion beyond the admitted slice card.

Apply the same failure budget to setup, fixture, wrapper, and runtime-launch loops. After the configured repeated signature, fence the failing Dispatch and choose one bounded replacement or deterministic Coordinator takeover from the recovered recipe; another worker repeating broad discovery is not a new attempt.

On escalation, settle or stop the current Dispatch, persist the bounded handoff, remove its writer ownership, and create one replacement Dispatch. Do not keep the former and replacement workers editing the same seam concurrently. A replacement packet starts from the last verified command, artifact identity, failure signature, and exact remaining step rather than the whole backlog or transcript. Escalate from rescue to decision authority only when the blocker requires a product, acceptance, architecture, risk, or authority decision rather than more implementation effort.

## Verify Worker Runtime Before Dispatch

A launcher receipt proves only the requested and effective launch options, not
the provider runtime. When a run requires a specific model or reasoning effort:

1. Resolve display labels to canonical CLI IDs from current provider help or
   model picker, accounting for settings and environment overrides.
2. Wait for TUI readiness and read the provider-rendered model and effort.
3. Keep the task undispatched until the observed identity matches the
   requirement; on mismatch, replace the terminal.

## Recover Launch Adapters Before Switching Providers

Distinguish an orchestration launch-flag rejection from provider unavailability. An unsupported model/effort flag or stale agent adapter does not prove that the requested provider or model cannot execute. Inspect the installed provider CLI's current help and the orchestrator's supported manual-launch path, then attempt one bounded supported invocation of the same requested model. Verify effective provider, model, and effort separately from returned session metadata or the provider-rendered runtime before dispatching business work. Record adapter failures separately from authentication, quota, and inference failures; apply the owner's fallback policy to the proven failure layer.

Honor the requested execution surface. When the owner requires visible Orca tabs, create and verify that tab before running even a model probe; a background one-shot call does not satisfy that requirement. If an existing provider session is still generating after its client terminal closes, inspect and reattach that same session before starting replacement work. Keep the orchestrator's custody/liveness state and the provider session's actual activity distinct, and reconcile task bookkeeping after recovering a completed report.

## Prove Interactive Prompt Submission

For an interactive agent terminal such as Claude Code, distinguish text insertion from prompt submission:

1. Deliver the prompt with an explicit Enter/submit action. If the terminal tool separates text entry from key submission, send Enter immediately afterward.
2. Inspect the target terminal until post-submit activity appears, such as a submit hook, agent response, reasoning state, or tool call.
3. Treat `input_accepted`, successful text delivery, or a prompt still visible in the composer as transport evidence only—not proof that work started.
4. If the prompt remains in the composer, send one explicit Enter without duplicating the prompt, then verify post-submit activity again.

## Monitor Progress, Not Noise

Monitor at a cadence proportional to expected task duration. A heartbeat proves liveness, not progress.

At dispatch, record the next progress-check deadline for every outstanding worker. While supervising urgent parallel work, inspect each outstanding worker at least once per minute unless its task packet sets a justified longer interval. Check transcript/activity and changed artifacts, not only mail. Before answering a status request, refresh the affected worker state and evidence; after a result arrives, inspect it and assign the next action or record its blocker before waiting again. Do not let unrelated documentation work suspend monitoring. Never report an ended probe, accepted input, or blocked bootstrap as a running worker.

For each running task, distinguish:

- **Alive and progressing:** new artifact, evidence, diagnosis, or milestone.
- **Alive but waiting:** dependency, approval, tool, or external state is explicit.
- **Stalled:** no meaningful progress beyond the configured threshold.
- **Failed/dead:** worker or environment is no longer usable.
- **Reported done:** worker submitted a result that still requires evidence and review.

When a task runs longer than expected, inspect its actual state before sending more prompts. Diagnose whether the delay is expected, blocked, stuck in verification, suffering tool failure, or caused by an oversized task. Report timing as evidence, not blame.

Treat urgent scope corrections as fences, not eventual advice. Require acknowledgement at the next observable worker boundary; if the worker continues mutating outside the corrected scope, stop or fence that Dispatch before assigning replacement work. Control-message delivery alone does not prove the correction took effect.

Distinguish a tool-call timeout from a child-process failure. Inspect the exact process, command line, output cursor, and ownership before retrying or terminating it; never infer a child PID from the agent or shell PID. Preserve a still-running verified process and monitor it through its actual handle.

If an oversized task is discovered before mutation, stop that dispatch and replace it with admitted slices. If mutation already exists, preserve the current diff, identify the nearest stable slice boundary, collect a bounded partial result, and rescope the remainder without discarding verified work.

## Recover Without Duplicating Work

When a Coordinator or Worker disappears:

1. Read the durable checkpoint and canonical task source.
2. Inspect existing sessions, worktrees, branches, files, processes, and pending message queues.
3. Drain any completed result before replacing the worker.
4. Verify the artifact identity and current mutations.
5. Resume the existing session when safe; otherwise dispatch a replacement with the recovered state and explicit ownership transfer.
6. Prevent the old and replacement Coordinators from dispatching concurrently.
7. Update the checkpoint with the recovery decision and remaining uncertainty.

Never infer that silence means failure. Never start duplicate work merely because a worker has not replied.

## Route Verification and Review Deliberately

Use `risk-based-testing` to choose verification depth. It does not determine review cadence:

- For ordinary MVP behavior, test stable public seams and run focused checks during implementation.
- Run broader gates at integration or release milestones rather than after every small task.
- Require stronger evidence for authorization, migration, reconciliation, concurrency, recovery, financial formulas, and data-loss risks.
- Do not invent safety, security, or hardening requirements that the run explicitly defers.
- Preserve required UI quality, responsive behavior, accessibility, and reference-CRUD parity when they are part of acceptance.
- Record what was not tested and the risk that remains.

Evaluate the review trigger only at a stable batch, milestone, shared-contract boundary, or configured high-risk boundary. When independent review is required, use `route-sdlc-reviews` to choose one final reviewer for the exact artifact. A supervisor decision or worker self-check is not independent review. Do not add a second final reviewer merely for confidence.

## Handle Human Gates Without Freezing the Run

Agent-to-agent messages are evidence or proposals, never human approval. When one branch needs approval:

- stop that mutation path;
- record the exact decision and artifact awaiting approval;
- continue independent safe tasks;
- do not broaden the approval to push, deploy, DB mutation, or other actions unless the human said so explicitly.

## Integrate and Finish the Goal

After each task result:

1. Treat `worker_done` as an interrupt: read back the delivery-root paths, branch, artifact, tracked/untracked/ignored runtime residue, and focused evidence before trusting the report.
2. Reconcile conflicts and shared-state changes.
3. Evaluate the configured review trigger; route review only when due.
4. Update the canonical task status and checkpoint.
5. Settle the Dispatch and reuse, retain, or release worker resources deliberately.
6. Recompute the ready queue; continue with the existing worker or dispatch only when the concurrency decision warrants it.

Complete this settlement loop before a general progress update. Re-list worker resources after release: reclaimable or unexpectedly retained terminals are unfinished lifecycle work, while identity-unproven or release-unknown residues remain explicitly recorded rather than force-closed. Settle completed work without creating replacement work merely to occupy a slot.

Where the backend provides a Dispatch lifecycle, settle the Dispatch before
releasing worker terminals. Remove worktrees through the orchestrator/Git
ownership path. Treat a residual directory containing junctions or workspace
dependency links as symlink-aware cleanup: report and retain it until its
targets are proven; never recursively delete it as an ordinary directory.

Before ending a Coordinator turn, prove one terminal condition: the run definition
of done passed; the user requested stop or handoff; or every remaining task is
blocked by a recorded human/external gate. A worker result, empty message queue,
or green partial check is not a terminal condition.

Declare a task complete only when its acceptance criteria pass. Declare the run complete only when the goal-level definition of done passes across all tasks, integration, required reviews, release gates, deploy state, live verification, and rollback readiness. State every false or unknown dimension explicitly.

When the run leaves validated in-scope changes in a Git repository, create cohesive commits by default after final integration and required review. A commit does not authorize push, deploy, DB mutation, history rewrite, or unrelated changes.

If a run, Coordinator, or worker transfers context, send only the checkpoint, slice card, artifact identity, binding decisions, changed paths, failures/evidence, and exact next action. Do not send the full transcript. A fresh Coordinator must be able to resume from this bounded handoff after reconciling it with the actual artifact and canonical task source.
