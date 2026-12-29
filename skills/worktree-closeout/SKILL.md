---
name: worktree-closeout
description: Close and reconcile Git or Orca worktrees safely. Use when parallel work finishes, work appears to be in another worktree, a repo has stale in-progress worktrees or terminals, or before removing worktrees and returning delivery to the main branch.
---

# Worktree closeout

Treat closeout as a delivery operation, not directory cleanup.

## Establish identity

1. Record the absolute delivery-root path, delivery branch, current HEAD, remote and intended integration target.
2. Inventory every related worktree with its absolute path, branch, HEAD, tracked/untracked status, ignored runtime artifacts, active agent/terminal state and parent lineage.
3. If the claimed result exists only in a worker, report that fact before changing anything. Never claim the delivery root was updated from a worker-side readback.

## Reconcile work

1. Preserve dirty worker state in a recoverable commit or other explicitly approved snapshot after staged-secret checks.
2. Compare worker changes against the delivery candidate. Account for every unique commit, changed/deleted path and material ignored artifact such as `.env`, certificates, SQLite files, uploads and generated reports.
3. Integrate the intended behavior into the delivery branch without discarding newer delivery-root fixes. Resolve conflicts from the primary contracts and test both intents.
4. Run focused checks during reconciliation, then the risk-proportionate release gate and runtime readback from the delivery root.
5. Push only when currently authorized. If a snapshot is intentionally not merged, make its recovery location and reason explicit.

## Close Orca worktrees (optional, when using Orca)

Before terminating any isolated worker workspace (including native swarm `share`/`branch` workspaces that delete on `kill`):

- Land/merge or preserve unique commits on the delivery branch first.
- Stop dev servers, watchers, and background processes inside the child worktree so OS file locks (especially on Windows) do not block removal.
- When closing a child code repository worktree under a meta/docs repository, reconcile any pending meta-repo docs, status pointers, or submodule references as the final Coordinator step.

For each fully reconciled child:

1. Verify it is clean and its commits/runtime artifacts are accounted for.
2. Store a closeout comment and set `workspace-status` to `completed`.
3. Stop its terminals.
4. Resolve and validate the exact absolute path, then remove only that worktree. Use force only when ignored artifacts were explicitly classified and removal is authorized.
5. Read back Git and Orca inventories. The delivery root must remain, removed paths must be absent, and remote/archive refs must match the recorded hashes when used.

Do not remove a worktree with unknown dirty state, unique commits, secrets, credentials, customer/production data, an active agent, or an unverified destination. Never use reset, force-push or broad recursive deletion as a closeout shortcut.

## Report

Separate reconciled, tested from delivery root, pushed, deployed, runtime-verified, worktrees removed and remaining unknowns. Include exact commit hashes and check results without exposing secret values.
