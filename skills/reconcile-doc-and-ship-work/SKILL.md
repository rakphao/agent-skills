---
name: reconcile-doc-and-ship-work
description: Use when the user wants full-project documentation reconciliation completed before committing and pushing, including Thai triggers such as "reconcile เอกสารทั้งโปรเจกต์ก่อนส่งงาน", "อัปเดตเอกสารแล้วส่งงาน", or invoking `reconcile-doc-and-ship-work` directly.
---

# Reconcile Full-Project Docs Before Shipping

Follow this mandatory sequence: run `reconcile-doc` across the entire project first, then run `ship-work` to verify, commit, and push.
Creating or editing this skill is not an invocation to ship work. Automatic skill selection never grants push authority unless the user's current request authorizes pushing.

## 1. Run `reconcile-doc` Across the Whole Project

- Identify the actual project root and delivery root from the repository and read applicable project rules.
- Read and execute the `reconcile-doc` skill scoped to the entire project's documentation. This phase ends with a reconciliation report before entering `ship-work`.
- Survey documentation across all parts of the project (root, subdirectories, and in-progress docs), covering READMEs, guides, API/schema specs, config examples, agent instructions, decision records, and status docs. Do not restrict the pass to recently modified files or a single `docs/` folder.
- Verify current-state claims against code, tests, canonical schema/config, runtime evidence, or confirmed decisions according to claim type. Fix proven drift following `reconcile-doc`.
- Handle generated docs through their canonical source process, keep historical/archive/vendor content explicitly separated with reasons, and preserve other contributors' work. When nested repositories exist, confirm ownership boundaries before including them in the shipment.
- Summarize audited scope, updated or confirmed-accurate docs, evidence, exclusions, and remaining unknowns. An empty code diff or clean working tree is not a reason to skip this step.

This phase passes only when every documentation area in project scope has been audited or explicitly excluded with a reason, current-state claims match evidence, and no contradiction or missing fact compromises the accuracy of the docs being shipped.
If coverage is incomplete or blocking contradictions remain, report `partial` with the blockers and stop before shipping. Never claim a full-project reconciliation succeeded when it did not.

## 2. Run `ship-work`

After phase 1 passes, read and execute `ship-work` for checks, staging, commit, and push while respecting its scope, ownership, and authority gates.
Reconciliation evidence from phase 1 may be reused only while the underlying artifacts remain unchanged; if anything changes afterward, re-verify affected docs with `reconcile-doc` before shipping.
If a required companion skill (`reconcile-doc` or `ship-work`) is unavailable, report the missing dependency and stop before committing or pushing.

## Output

Report separately: documentation scope and reconciliation outcome, checks passed or failed, commits created, push status, excluded files, and remaining blockers.
Deployment and live-system verification require separate evidence and authorization beyond commit/push.
