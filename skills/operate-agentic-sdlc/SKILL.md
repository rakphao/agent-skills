---
name: operate-agentic-sdlc
description: Plan and sequence independently verifiable tickets, including drafts from to-tickets. Coordinate resumable SDLC work across workers and sessions with risk-based routing, recovery, and verified closeout. For ticket planning alone use Plan Tickets. Skip simple one-shot delegation and unsupervised handoffs.
---

# Operate Agentic SDLC

## Plan Tickets

Use this section alone for planning. When the user invokes `to-tickets`, check the draft before presenting it for approval. Keep its format, tracker and publication rules. Do this in the same pass. Planning grants no authority to publish, dispatch or change scope.

- Start from the next milestone and what users must be able to do. Give each ticket an observable outcome, an owner and evidence that can close it. Keep implementation and tests for one behavior together.
- Split independently testable outcomes when separate owners, access, risk or delivery dates would hold up the rest. Break oversized work at a verifiable boundary that fits one worker's context. Merge fragments that prove nothing on their own. Preserve a safe migration sequence when intermediate changes cannot stand alone.
- For each blocker ask what cannot **start** without it. Keep only necessary start dependencies. Record a later integration, approval or release check at the boundary it actually gates. Reference common requirements once and keep affected checks mandatory.
- Walk the order. Resolve cycles, prioritize the smallest working path and work that unlocks others, then identify independent work that can start now. Request slow external inputs early. Avoid serializing by ticket number.
- Check that every requirement still has a home. For example, account matching can pass against controlled provider responses while a linked live callback check blocks enabling sign-in. If live sign-in is required for this milestone, it remains blocked. Preserve existing commitments and obtain approval for any deferral.

Flag only material trade-offs in the proposal. Use `route-sdlc-reviews` for independent plan review when requested, required by policy, or when a risky design decision needs assessment before implementation.

## Run the Work

For execution, keep progress recoverable across sessions. Group related work for planning and review while allowing independent tasks to start as soon as they are ready.

## Keep Ready Work Moving

For authorized multi-worker execution, default to **8 active workers across the whole run**. Apply user changes immediately. A requested count replaces the target. A maximum alone caps it. When reducing concurrency, pause new starts and let existing work finish until capacity opens unless the user directs otherwise.

Count confirmed workers making progress once across all groups. Track coordinators, independent reviewers, blocked workers and idle sessions separately. Reserve a slot for each pending launch until verified or resolved. Respect resource limits across all roles.

1. At startup and after recovery, reconcile active assignments and pending results with the ready queue. Dispatch independent work up to the target. If the backend recommends small launch batches, verify each batch started and continue while capacity remains. Respect hard limits.
2. Prepare the next assignments while workers run. On a result, blocker, priority change or freed slot, update the queue and start eligible work without waiting for the whole group or an unrelated review. Reuse available workers when useful. Scope exclusive access to the resources actually affected.
3. Before waiting, check for ready work and available capacity. If below target, look for independent work or a bottleneck to resolve. When dependencies, contention, budget or limited useful work constrain parallelism, run fewer workers. Explain the constraint and when to reassess it in the next update. Never invent tasks to fill slots.

When coordination delays ready work, delegate one domain's assignments, evidence and review follow-up to a lead under the same Coordinator and shared target.

## Keep Roles Separate From Products

Treat these as logical roles. Assign them to whichever agents and tools suit the run:

- **Supervisor** owns the goal, acceptance boundary, escalation, and truthful status to the human.
- **Coordinator** maintains task state, dependencies, routing inputs, integration, and completion accounting.
- **Watchdog/Monitor** observes liveness and progress, detects stalls, and triggers the documented recovery path. It does not invent product decisions.
- **Orchestrator** is the mechanism that creates, observes, communicates with, and settles worker sessions. Examples include Orca and tmux-based workflows.
- **Worker/Subagent** executes one bounded task with explicit ownership and stop conditions.
- **Reviewer** independently checks the exact artifact against its assigned Spec, Standards, or risk boundary.

One agent may hold Supervisor and Coordinator roles, but the run must not depend on that process remaining alive. Use exactly one active Coordinator for a run at a time. A replacement Coordinator assumes the same logical role from durable state. The orchestrator executes lifecycle operations; it does not become an LLM role or make product decisions.

Choose capable agents and tools for each role. Keep required independence, safety and quality fixed. Minimize time and credits per accepted outcome, including retries, context reloads, reviews and rework. A higher unit rate can be worthwhile when it removes costly iterations. Honor user choices and compare similar work before changing defaults.

### Choose Between In-Runtime Swarm and Single Agent

Multi-worker execution affects code quality as well as throughput:

- **Prefer an in-runtime swarm** when work splits along clean file or module boundaries and a shared contract (schema, interfaces, design tokens, and isolated test DBs/ports per worker) is locked before dispatch. Separate worker contexts prevent context rot, remove cross-terminal handoff overhead, and allow deeper test and QA passes.
- **Prefer a single agent** for small changes (1-3 files), tightly coupled core refactors where edits touch shared abstractions across the codebase, or open-ended debugging before a root cause is established.
- **Keep final review independent across runtimes:** self-checks inside an authoring swarm improve hygiene but do not satisfy independent review. Send each coherent stable batch to a fresh reviewer outside the authoring session (preferring a distinct runtime or provider for high-risk batches) per `route-sdlc-reviews`.
- **Do not rely on PTY wake-ups when bridging an in-runtime swarm to external Orca dispatches:** TUI status-bar repaints or ConPTY stalls can cause Orca mail delivery to hold (`has not settled at its prompt`). Whenever a swarm Coordinator dispatches an external worker/reviewer through Orca, run `orca orchestration check --run <runId> --wait` as a background task (or a bounded `schedule` timer polling `worker-show`) so completion wakes the Coordinator directly without closing `/swarm` or blocking pipelined next-wave work.
- **Isolate worktrees at the child code repository, not a meta repo:**
  - When a project separates a meta/docs repo from a child `code/` repo, create worker worktrees against the child repo directly. Use `read-only` context bridging to meta docs in three layers: (1) a short pointer in `code/AGENTS.md` to meta docs, (2) absolute meta-doc paths and locked interface contracts in each worker brief, and (3) an optional read-only `.meta-docs` symlink/junction created during worktree setup (excluded from Git via `.git/info/exclude`).
  - Never symlink the same mutable `code/` directory into multiple worktrees. Worktrees isolate code, not runtime state: run DB migrations, shared ports, Docker services, and stateful E2E suites sequentially (or with isolated DB/ports per worker), and lock shared schemas/contracts/lockfiles before fan-out.
- **Keep host-level account selection manual:** Where an orchestrator persists active account/profile globally (e.g., Orca `account select`), agents must inspect and report the active profile without switching accounts autonomously. Pass `--model` and `--effort` per launch (or provider-specific variant syntax such as `provider/model#variant` in OpenCode), and define a Supervisor fallback across backup profiles or alternate harnesses when a rolling rate limit (e.g., 5-hour cap) hits.

## Choose the Continuity Profile

Default to **resumable**:

- Persist state outside chat context.
- Accept that work may pause if the active Coordinator dies.
- Let a new session inspect and resume without losing decisions or duplicating work.

Use **auto-recovering** only when the run genuinely requires unattended restart:

- Add an external watchdog that can detect Coordinator loss and start a replacement.
- Add lease, generation, or fencing controls when needed to prevent two Coordinators from dispatching simultaneously.
- Keep this extra machinery out of ordinary runs.
- **Use Queue + External Watchdog instead of serial session relay chains for unattended/overnight runs:**
  - Keep canonical ticket state, dependencies, and leases in durable Git/tracker storage, never in session RAM.
  - Run the **External Watchdog/Monitor** outside the authoring `/swarm` on a distinct, lightweight, Orca-native runtime (e.g., a lightweight Codex model on a 10-15 min schedule, not the same TUI runtime it monitors).
    - **Preferred Orca automation wiring:** use `--provider` with a deterministic `--precheck` script (0 LLM tokens when healthy/no stalls) and `--extra-agent-args` to pin a lightweight model when direct `--model` is unavailable in provider mode; reserve `--bot` for monitors that must converse in a persistent chat/thread.
  - Restrict the External Monitor to **read-only code + SLA/recovery authority** (never edit code or spawn competing workers, preventing split-brain):
    1. **Drain stalled completions:** If an external dispatch (`worker-show`) settled without Coordinator activity beyond threshold, wake or nudge the Coordinator.
    2. **Recover frozen TUI/ConPTY via Wave Rotation:** If the Coordinator terminal is unresponsive (`lastOutputAt` stale or stdin non-echoing), fence it and launch a fresh Coordinator from the durable checkpoint rather than running one TUI session continuously for 12-24 hours.
    3. **Audit concurrency utilization:** Compare active workers against `target = min(ready_non_overlapping_tickets, max_concurrency)`; when under-utilized without an active merge/migration gate, send a directive nudge to the Supervisor listing exact ready independent ticket IDs (without forcing parallel edits onto conflicting shared files).
    4. **Quarantine and skip-on-block:** Enforce a bounded retry budget per ticket (e.g., 2-3 failed runs/rejections); isolate failing diffs on the ticket branch, mark `blocked` with evidence, pause only dependent children, and keep all independent DAG branches moving.

Do not describe resumable work as highly available. The guarantee is recoverability unless external automation provides restart.

## Establish the Run Contract

Record shared decisions once before dispatch. Reuse the canonical plan and backend state. Individual tasks need only their specific details and exceptions.

1. Goal and concrete definition of done.
2. Canonical task source: GitHub Issues, Plane, Markdown, or another single authority.
3. Orchestration backend and continuity profile.
4. Task dependencies, ownership boundaries, worker target and any binding capacity limits.
5. Effective model registry snapshot, routing budget, and reviewer trigger.
6. Risk class, acceptance criteria, required checks and verification scope.
7. Progress checks, stall, retry and escalation thresholds appropriate to task duration.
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

Include the required capabilities, risk, tools, ownership, context needs, applicable budgets and review trigger in the assignment or its referenced contract. Treat unknown costs as unknown. Record the requested selector and observed provider and model separately.

Use one maintained model inventory when available. A missing entry calls for capability evidence or a bounded trial. Escalate unresolved high-risk suitability. Reuse evidence while runtime and configuration remain unchanged. When examining usage, separate fresh input, cache reads and output. Check the applicable plan and speed before converting counts to credits. Raw tokens and account-wide limits alone cannot establish task cost.

## Persist a Minimal Checkpoint

Use the task system or a durable run file as a checkpoint. Capture dispatches, decisions, results, verdicts, commits, production changes, approvals, recovery and milestones as they happen. Link existing evidence instead of rewriting the same state across logs.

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

Use the approved ticket boundaries from Plan Tickets. A session may finish multiple related tickets. Keep acceptance and evidence attributable to each.

Send each worker only:

- the observable outcome, acceptance criteria and exclusions;
- exact task/artifact identity and relevant code/test/doc starting paths;
- shared interface contracts and binding decisions needed for this task;
- owned files, dependencies, integration owner and collision boundaries;
- focused verification, result format, stop/escalation and authority limits.

Default to a fresh task-specific packet rather than inherited full conversation history. The coordinator holds broad project context; workers expand reading only along dependencies actually needed. Do not ask every worker to read the whole codebase, backlog or all documents. Required instructions for the selected scope still apply and must be read completely; this is not permission to replace them with a coordinator summary.

Within a continuing context, send changes and references to stable evidence. After recovery, use the checkpoint to reread missing or changed instructions and evidence. When context grows without progress, checkpoint at a stable boundary and transfer only what the next step needs.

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

Use the same scheduling checks in ordinary and persistent sessions. After dispatching ready work, use completion events with a bounded progress check or a timed wait. Set the interval by task duration and risk. On timeout, batch-check all unfinished assignments, including silent workers. Inspect changed output or suspected stalls and revisit the ready queue. A heartbeat proves only liveness. Let short tools finish in one call.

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

Use `risk-based-testing` for verification depth. For each check, identify the failure it can expose and whether valid evidence already covers it. Repeat when the artifact, environment, risk or coverage calls for it. Never weaken assertions, coverage, safety or acceptance to meet a token or time target.

- For ordinary MVP behavior, test stable public seams and run focused checks during implementation.
- Run broader gates at integration or release milestones rather than after every small task.
- Require stronger evidence for authorization, migration, reconciliation, concurrency, recovery, financial formulas, and data-loss risks.
- Do not invent safety, security, or hardening requirements that the run explicitly defers.
- Preserve required UI quality, responsive behavior, accessibility, and reference-CRUD parity when they are part of acceptance.
- Record what was not tested and the risk that remains.

Apply the review trigger at stable batch, milestone, shared-contract or high-risk boundaries. When due, use `route-sdlc-reviews`. An authorized worker or lead can coordinate directly with the independent reviewer and return the pinned verdict, findings and evidence. The Coordinator verifies scope and settles the result without repeating a valid review.

## Handle Human Gates Without Freezing the Run

Agent-to-agent messages are evidence or proposals, never human approval. When one branch needs approval:

- stop that mutation path;
- record the exact decision and artifact awaiting approval;
- continue independent safe tasks;
- do not broaden the approval to push, deploy, DB mutation, or other actions unless the human said so explicitly.

## Integrate and Finish the Goal

After each task result:

1. Read back the delivered artifact, paths, branch, tracked and untracked changes, ignored runtime residue and focused evidence. Resolve conflicts and shared changes.
2. Check which acceptance criteria and reviews apply to this exact result. Keep unresolved blockers on affected outcomes. Settle independently proven tickets promptly.
3. Update the canonical status and checkpoint, settle the Dispatch, and reuse or release resources. Recompute the ready queue when results or priorities change.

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
