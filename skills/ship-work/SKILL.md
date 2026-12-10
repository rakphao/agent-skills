---
name: ship-work
description: Use when the user asks to ship, land, ส่งงาน, ปิดงาน, or commit and push current work; when they run /ship or /ship-work; or when they ask to reconcile docs if needed then commit and push.
---

# Ship work

Invoking this skill authorizes an ordinary commit of in-scope task work and an ordinary push of the current branch. It does not authorize force-push, amend, rebase, history rewrite, deploy, or unrelated dirty files.

## Sequence

1. Record delivery root, branch, upstream, and `git status --short`.
2. Run focused checks for this delta if they are not already proven in this session. Stop on failure.
3. **REQUIRED SUB-SKILL:** `reconcile-doc` when the delta can affect docs, terminology, schema, config, or confirmed decisions. Skip only when the tree has no such delta.
4. Classify every changed and untracked path. Stage only this task. Exclude secrets, `.env`, credentials, runtime state, generated noise, and other people's work. If ownership or scope is mixed, stop and ask.
5. If there is nothing to commit, keep going to push any unpushed commits on this branch.
6. Commit with the repo's message and trailer conventions. Do not amend or skip hooks.
7. Push the current branch to its upstream with a regular `git push`. If upstream is missing, `git push -u origin HEAD`. If the branch is behind, diverged, or the push needs force, stop and report. Never force-push.
8. Read back `git status -sb` and the pushed commit hash.

## Done

Report separately: docs reconciled or skipped and why; commit hash or `nothing to commit`; push result (`<local>..<remote> <branch>`); excluded paths; remaining blockers.

`push all` means every in-scope commit on this branch, not `git push --all`.
