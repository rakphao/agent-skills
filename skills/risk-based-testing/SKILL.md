---
name: risk-based-testing
description: Use when implementing, fixing, or refactoring code. Select verification depth by risk and test stable public seams.
license: MIT
metadata:
  hermes:
    tags: [testing, tdd, verification, risk, red-green]
    related_skills: [code-review, systematic-debugging]
---

# Risk-Based Testing

## Overview

Choose evidence by failure risk. Use strict RED–GREEN where a regression would be costly or a bug can be reproduced, public-seam tracer bullets for normal feature work, and direct verification for changes that do not benefit from an artificial failing test.

Project instructions and an explicit user request may raise the required rigor. They may not justify deleting or overwriting pre-existing work merely because it was written before a test.

## Classify the change

Choose the highest applicable class before editing:

| Class | Typical work | Required approach |
|---|---|---|
| A — strict | Reproducible bug; security, authority, recovery, reconciliation, transaction, locking, migration, data-loss, or other high-risk behavior | Strict RED–GREEN through an approved public seam |
| B — normal behavior | New or changed observable behavior with ordinary regression risk, including backend contracts, library APIs, and business behavior | One public-seam tracer bullet at a time; prefer RED–GREEN |
| C — verification-first | Behavior-preserving refactor with adequate coverage, config, docs, generated code, dependency wiring, or mechanical transformation | Use the strongest proportionate evidence; no artificial RED required |
| D — spike or incident containment | Explicitly disposable exploration or urgent mitigation | Isolate and label it; verify the mitigation, then add durable regression evidence when the situation is controlled |

When a project policy already classifies the work or names the seam, follow it without asking the user again. Ask one short question only when a real ambiguity changes the seam, risk class, or acceptable live impact.

Completion criterion: the work has one declared class and a stable observable seam or verification target.

Class D governs temporary incident containment even when the affected behavior is high-risk. Once impact is contained, the permanent fix returns to Class A.

## Class A — strict RED–GREEN

1. State the public behavior and independent expected result.
2. Write one focused test through the public or pre-approved seam.
3. Run it and confirm it fails for the expected missing behavior or reproduced defect—not a typo, broken fixture, or environment failure.
4. Implement the smallest correction that makes that test pass.
5. Run the focused test, then the relevant broader suite.
6. Refactor only while the suite remains green.

If code already exists, preserve it. Use a branch/worktree or snapshot the diff, then add a characterization or regression test around the observed behavior. Never delete user, contributor, or pre-existing code solely to recreate test-first ordering.

Completion criterion: expected RED and GREEN outputs are observed, the oracle is traceable to an independent requirement or invariant, and broader regression checks pass. Review cadence belongs to the run's review policy, not this testing class.

## Class B — public-seam tracer bullets

Work vertically: one behavior → one test → minimal implementation → next behavior.

- Test public contracts and stable integration boundaries, not private helpers.
- A helper is covered by the public behavior unless it owns an independently meaningful contract.
- Prefer real collaborators. Mock only a costly, unsafe, nondeterministic, or unavailable external boundary.
- Expected values must come from a specification, worked example, invariant, or other independent oracle—not by recomputing the implementation.
- Extend an existing test layer before creating new test infrastructure.
- Avoid horizontal piles of imagined tests.

Completion criterion: each retained test protects an observable capability and survives an implementation-only refactor.

## Class C — proportionate verification

Do not manufacture a failing test for work whose intended behavior already exists or whose artifact is declarative. Select evidence that can actually disagree with the change:

- behavior-preserving refactor: existing focused tests, type checking, static analysis, and a relevant integration/smoke path;
- config or policy: parser/schema validation, dry-run, effective-config readback, and bounded smoke test;
- docs or templates: link/reference checks, rendering or example validation, and `git diff --check`;
- generated or mechanical changes: generator reproducibility, golden/semantic diff, build, and representative integration check;
- dependency/build wiring: lockfile validation, clean build, targeted runtime import/startup, and rollback evidence.

Completion criterion: evidence matches the artifact type and material risks; any untested dimension is reported explicitly.

## Class D — spike or incident containment

- Keep spikes disposable and outside the production path until reimplemented or reviewed for retention.
- During an incident, stopping impact may precede a regression test when delay increases harm.
- Preserve forensic evidence and existing work.
- Once contained, add a regression test when reproducible and run the normal high-risk gates before calling the permanent fix complete.

Completion criterion: containment and permanent-fix status are reported separately, with residual risk and follow-up evidence visible.

## Unattended-agent contract

A handoff to a coding agent must include:

- risk class and public seam;
- authorized environment and live-impact boundary; destructive or live verification requires explicit prior authority;
- acceptance criteria and independent oracle;
- focused and broader verification commands;
- stop conditions for flaky tests, missing dependencies, unexpected RED, or environment failures;
- prohibition on weakening assertions or editing tests merely to obtain GREEN;
- preservation of unrelated and pre-existing work through an isolated branch/worktree.

Record concise RED/GREEN or alternative verification evidence. A passing test alone is not proof that the requirement or oracle is correct.

## Common pitfalls

1. **Test-per-function accounting.** It couples tests to private structure. Protect public behavior instead.
2. **Artificial RED during a covered refactor.** Existing tests should remain green when behavior is unchanged; use Class C evidence.
3. **Mocks as the system.** Exercise real boundaries where risk lives.
4. **Tests after a bug without reproduction.** For reproducible defects, first show the regression test catches the defect.
5. **Ritual over impact.** More tests can add brittleness without reducing meaningful risk.
6. **Deleting existing work to satisfy chronology.** Preserve it and establish characterization/regression evidence around it.
7. **Treating RED as correctness proof.** Trace the requirement and oracle to evidence independent of the implementation.

## Verification checklist

- [ ] Risk class and seam/target are explicit
- [ ] Class A has observed expected RED then GREEN
- [ ] Class B tests public behavior in vertical slices
- [ ] Class C evidence matches the artifact and risk
- [ ] Existing and unrelated work is preserved
- [ ] Focused checks and justified broader gates pass
- [ ] Residual risk and skipped dimensions are reported
- [ ] High-risk test oracle is traceable to an independent requirement or invariant
