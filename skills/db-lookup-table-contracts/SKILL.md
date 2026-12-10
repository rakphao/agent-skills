---
name: db-lookup-table-contracts
description: Use when application behavior depends on rows in a database lookup or reference table, especially with surrogate IDs, editable or external codes, nullable application keys, tenant-scoped or temporal values, inactive rows, seed/import drift, localization, or unknown values across service versions.
---

# DB Lookup Table Contracts

Treat a lookup value as an application contract only when evidence shows that it changes behavior. Keep relational identity, domain identity, application behavior, and presentation separate.

## Establish current truth

Inspect schema/constraints, migrations/seeds, branches/validation, admin/API mutations, imports/integrations, and tests. When actual rows or drift matter, compare repository evidence with the live DB read-only.

Classify the lookup:

- `DISPLAY_ONLY`: rows affect presentation only.
- `BEHAVIOR_DEPENDENT`: one or more values change validation, calculation, permission, workflow, or integration behavior.
- `OPEN_ENDED`: values may be added by tenants, integrations, or newer service versions.
- `UNKNOWN`: evidence is incomplete or conflicting.

Use `FACT`, `INFERRED`, `UNKNOWN`, or `CONFLICT` labels only when ambiguity materially affects the decision.

## Separate the identifiers

```text
Database relationship → surrogate/row ID
Domain identity        → stable external or business code
Application behavior   → immutable application key or typed value
Presentation           → editable label, description, translation, sort order
```

Do not branch on a surrogate row ID or display label. A numeric value is not automatically a surrogate ID: an externally standardized numeric code may be the correct domain contract.

Use an existing `code` for behavior only when it is unique in the right scope, immutable for that meaning, controlled by migrations/import policy, and safe across versions. Otherwise add a separate `application_key` or `system_key`.

If only some rows affect behavior, a nullable application key is valid. Define `NULL` as “no special behavior,” not “unknown.” Check the target DB's NULL and partial/filtered-index semantics before selecting a uniqueness constraint.

Use a closed enum only for a closed, version-coordinated set. For tenant-defined or forward-extensible values, prefer a typed value object plus an explicit registry/handler policy.

## Resolve scope and lifecycle

| Condition | Required contract |
|---|---|
| Tenant-specific | Separate global and tenant-scoped keys; define uniqueness and resolution scope |
| Hierarchical | Define whether behavior follows the node or ancestry; prevent cycles and define reparenting impact |
| Temporal/versioned | Define effective ranges, overlap rules, and historical interpretation |
| Inactive/soft-deleted | Separate new-write policy from historical-read policy |
| Localized | Translate presentation only; locale fallback must not choose behavior |

Treat unknown, inactive, and `NULL` as different states. Choose unknown-key behavior by boundary:

| Boundary | Safe default unless requirements differ |
|---|---|
| Permission, money, compliance, state transition | Fail closed with a diagnostic |
| Command/write API | Reject or quarantine without partial mutation |
| Read/storage/relay | Preserve and round-trip an opaque value when safe; never coerce it to known behavior |
| Display/report | Show an explicit unknown state; do not silently map to `OTHER` or `DEFAULT` |

For distributed rollout, document compatibility and deploy readers/consumers before producers emit a new key.

## Migrate, seed, and import

1. Inventory behavior comparisons and required rows; detect duplicate, null, orphan, unknown, inactive, and conflicting values.
2. Add the stable key without renumbering or deleting IDs. Backfill from an explicit reviewed mapping, never row order or arithmetic unless that is the tested contract.
3. Preflight uniqueness in the correct tenant/time scope, then add constraints appropriate to the DB engine.
4. Make seeds/imports idempotent by contract key, not surrogate ID. Same key/same meaning may be a no-op or display update; same key/different meaning must stop as a conflict. Never blind-upsert contract semantics.
5. Add typed mapping/registry policy, relationships, and admin/API immutability controls; replace call sites in compatibility order.
6. Remove compatibility code only after code, data, and usage verification pass.

## Verify behavior

Cover the cases relevant to the contract: clean migration; repeated seeds/imports; collision and legacy-data detection; external numeric codes versus surrogate IDs; tenant isolation; hierarchy cycles/reparenting; temporal overlaps/history; inactive new-write/historical-read behavior; mixed-version unknown keys; nullable ordinary rows; and label/translation/order changes that must not change behavior.

## Common mistakes

- Branching on a surrogate ID, display field, or editable code.
- Rejecting an external code merely because it is numeric.
- Forcing display-only or open-ended rows into a closed enum.
- Assuming uniqueness and NULL behavior are portable across DB engines.
- Allowing seeds/imports to overwrite same-key/different-meaning collisions.
- Collapsing unknown, inactive, and `NULL` into one fallback.
- Presenting live drift from migrations/seeds as settled repository truth.

## Review output

| Lookup | Classification | Identifier contracts | Scope/lifecycle/version policy | Logic evidence | Defects | Migration action |
|---|---|---|---|---|---|---|

Separate current runtime truth from target architecture. Do not turn display-only data into an enum or rules engine without demonstrated behavior dependency.
