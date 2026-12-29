---
name: reconcile-doc
description: Use when project documentation may be stale after changes to code, schema, runtime behavior, configuration, terminology, or confirmed decisions; when the user asks to reconcile or sync docs; or before a commit/push whose changes may affect documentation.
---

# Reconcile Project Documentation

Bring affected documentation into agreement with verified behavior and confirmed decisions. Record history or lessons only when the project's conventions and evidence require them.

When the same request also asks to commit and push (such as `ship` or `/ship`), finish this skill then follow `ship-work`. Do not expand this skill into git closeout.

## Workflow

1. Identify the actual delta: behavior, schema, configuration, terminology, interface, or confirmed decision.
2. Establish authority for each claim. Depending on the topic, authority may be runtime behavior, tests, canonical schema/migrations, configuration, code, a controlled document, or a confirmed decision. Surface conflicts; do not choose merely because one source is code.
3. Search the relevant repository scope for affected terms and concepts: `README*`, docs, API/schema specifications, examples, configuration, instructions, changelogs, decision records, and generated-source definitions.
4. Classify each hit:
   - current-state documentation to update or remove;
   - historical/decision record to preserve according to project policy;
   - generated/vendor/archive content to regenerate, leave untouched, or exclude explicitly;
   - unrelated wording that should remain.
5. Separate reconciliation from a new decision. Sync an already-confirmed contract; request a decision before inventing a new one.
6. Apply the narrowest complete update. Preserve valid user-owned content and follow the project's versioning, changelog, history, and instruction-file conventions instead of imposing new ones.
7. Run a stale-term, required-term, and UTF-8/mojibake encoding sweep across the affected Markdown/doc scope (reject invalid UTF-8 bytes such as CP1252 `0x97` or garbled multi-byte sequences and verify local relative links resolve). Review every match manually; historical mentions may be correct.
8. Report changed docs, authority/evidence used, deliberate exclusions, unresolved conflicts, and verification performed.

## Stop conditions

- No drift found: report a no-op.
- Authority is missing or contradictory: stop at the decision boundary.
- A change would rewrite historical evidence, generated/vendor content, or unrelated user changes: exclude it or ask before proceeding.
- The request is only to read, summarize, translate, or answer from docs: do not mutate documentation.

## Lessons

Do not create a lesson automatically. Record one only when a recurring, high-impact failure is supported by evidence and the chosen location is the narrowest durable scope. Keep one-off incidents in ordinary project records, not standing agent rules.

## Common mistakes

- Treating code as universal ground truth.
- Updating only the primary document and missing README/config/API/instruction references.
- Preserving stale current-state text merely to keep history.
- Bumping versions or adding changelogs where the project has no such convention.
- Triggering a full documentation sweep for a code-only change that cannot affect docs.
- Turning one incident into a permanent rule.
- Leaving invalid UTF-8 bytes or mojibake in Markdown files undetected across Windows/POSIX edits.

## Done

The affected scope is consistent with verified authority, deliberate exclusions are named, generated content was handled through its source process, and no new product/architecture decision was smuggled in as documentation sync.
