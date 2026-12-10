---
name: moving-work
description: Use when the user asks to move work to another session or machine, including "ย้าย session", "ย้ายเครื่อง", session handoff, or machine handoff.
---

# Moving Work

Create a resumable repository state. Use a handoff skill (when installed) for conversation context and Git as the source of truth.

## Choose the mode

- **Move session:** write the repo handoff and commit all intended work for the current task. Do not push.
- **Move machine:** write the repo handoff, commit all intended work in every in-scope repository, then push every new commit. This mode authorizes ordinary pushes, never force-push.
- If the mode is unclear, default to **Move session**: commit the handoff and in-scope work, but do not push.

## Prepare the handoff

1. **Optional sub-skill:** If a dedicated handoff skill (such as `handoff`) is available, invoke it with the user's next-session focus to draft redacted conversation context; otherwise write `HANDOFF.md` directly using the required fields in step 5.
2. Discover the Git root and every nested repository or submodule that contains work for the current task. Exclude unrelated repositories.
3. Inspect branch, upstream, remote, worktree, staged changes, and merge/rebase state in each repository. Preserve unrelated or contributor-owned changes.
4. Write or update `HANDOFF.md` at the coordinating repository root. If an existing file contains unrelated unmerged information, stop before replacing it.
5. Keep only: goal, verified state, decisions, constraints, relevant files/repos, attempts, checks, remaining work, and exact next step. Reference commits, diffs, plans, issues, and ADRs. Redact secrets, credentials, PII, and large logs.

## Verify and commit

1. Run proportionate checks and record actual results in `HANDOFF.md`. Keep historical and current evidence distinct.
2. Classify every changed/untracked path before staging. “All work” means intentional task work including `HANDOFF.md`; exclude secrets, runtime state, generated noise, unrelated edits, and unknown ownership.
3. Respect repository rules for commit structure, trailers, generated files, and docs. Use cohesive commits.
4. For nested repositories, commit leaves before parents so parent commits record the intended child revisions.
5. Review staged diff and file list, then commit. Do not amend, rewrite history, bypass hooks, or discard changes without explicit authorization.
6. Verify expected commits. A dirty tree is acceptable only for deliberately excluded work listed in `HANDOFF.md` and the final report.

## Move machine: push all

1. Fetch each intended remote without exposing credentials. Confirm branch/upstream relation.
2. If a repository is behind, diverged, detached, conflicted, lacks an expected upstream, or requires history rewriting, stop that repository and report the blocker. Never force-push or guess a destination.
3. Push nested repositories before parents, limited to commits selected for this handoff.
4. Fetch after each push and verify the remote commit. If any push fails, report pushed and unpushed repositories separately with the recovery step.

## Completion report

Report separately:

- handoff path;
- repositories, branches, and commits created;
- checks run and results;
- push result per repository, or `not pushed` for Move session;
- deliberately excluded changes and remaining blockers.

Do not claim that a fresh session or another machine can resume until the handoff is committed and all actions required by the selected mode are verified.
