---
name: ui-ux-best-practice
description: >
  Use whenever building, scaffolding, implementing, reviewing, or refactoring
  CRUD/admin screens, including list, view, edit, form, table, dialog,
  search/filter, pagination, row actions, loading/empty/error/success states,
  microcopy, permissions, or destructive actions; also use when defining CRUD
  acceptance criteria or kickoff checklists (including Thai triggers such as
  "มาตรฐาน UI/UX", "ตรวจหน้า CRUD", "รีวิวหน้า admin").
---

# UI/UX Best Practice: Enterprise Admin / CRUD

UI standards for **list / view / edit / form / table / dialog** screens in enterprise admin applications used by non-developer staff and managers.

**Core principle:** Everything must be **human-readable, recoverable from mistakes, and transparent about what the system is doing**. When a verified reference page or component exists in the project, **clone that proven pattern** rather than inventing new UX per module.

**Every rule below is mandatory and cannot be trimmed unilaterally.** Excuses such as "MVP / polish later / senior said so" do not waive these rules.

This skill is the **Owner Acceptance Standard** for CRUD work, independent of framework or component library. When triggered, load [CHECKLIST.md](CHECKLIST.md) and apply every applicable section as automatic acceptance criteria. Agents may not drop items on their own; if a real-world constraint conflicts, report the conflict and let the owner decide. Exceptions apply only when the owner explicitly overrides them for the current task.

## When to Use / Not Use

**Use:** Admin/CRUD list, view, edit, form, table, dialog, and search screens; kickoff acceptance criteria; UI reviews for these flows.

**Not:** Landing pages, marketing sites, or open-ended visual design (use `frontend-design` when available in the runtime).
**Not:** Design tokens, sizing, colors, or typography (owned by the project's design system).

**Supporting files:** [CHECKLIST.md](CHECKLIST.md) (acceptance criteria) and [RATIONALES.md](RATIONALES.md) (disallowed excuses and anti-patterns).

## Routing

| Situation | Action |
|---|---|
| Main list page | Apply all of sections 1 and 2 (search, numbered pagination, row actions, states) |
| Sub-table / sub-resource inside a detail page | Require empty state, permission-aware actions, and pending/error feedback; numbered pagination is optional for small datasets |
| Tokens, colors, fonts, control sizing | Follow the project's design system; this skill does not define tokens |

---

## 1) List Page

- **Search / filter section** at the top (section 2).
- **Numbered pagination** (not just Previous/Next) + **default page size of 10** with 10 / 20 / 50 options.
- Display **total count and visible range** (for example, `1-10 of 57`).
- Each row provides **row actions: View / Edit / Delete (or Deactivate)**. Never force users to open the View page before they can edit.
- **Row title/name is clickable** and navigates to the View page.
- Unauthorized actions are **hidden or disabled** (section 8); never show an enabled button that fails on click.
- No records: show an **empty state + permission-aware CTA**, never a blank table.
- Sorting must execute server-side on whitelisted fields, persist `sort` and `direction` in the URL, and indicate the active sort direction in the header. **Never sort only the current page when pagination is server-side.**
- Provide zebra striping (alternating row backgrounds) and hover states; keep status, date, and action columns sized to content; right-align the actions column and keep actions on a single line when space permits.
- Keep the page-size selector grouped with pagination, ensuring its dropdown/popover is never clipped by container or viewport boundaries.
- Render multi-select row checkboxes only when the backend exposes a real batch operation capability for that resource. **Never add a user-facing toggle to enable selection mode without backend batch support.** Starters may keep a disabled implementation for future cloning, but must not expose unsupported batch UI.

## 2) Search / Filter

- Choose the **interaction strategy per surface** based on complexity, data volume, query cost, and latency, and keep it consistent within the same menu section:
  - **Auto-apply:** simple filters with fast, lightweight queries. Debounce text inputs before committing; finite selects may commit immediately or coalesce briefly if request rate stays controlled.
  - **Explicit-submit:** multi-criteria filters, combined filter building, large datasets, expensive queries, or high latency. Keep draft state separate from effective filters and commit on clicking **"Search"** or pressing Enter in the search form.
- Record the chosen strategy and rationale in acceptance/parity evidence. Any difference between pages in the same menu requires verifiable volume, performance, or contract justification.
- Provide a **"Reset"** button that clears all fields and returns to page 1.
- **Every filter must have an explicit label** (never rely on placeholder text alone).
- Text search inputs use an **input group with an inline clear (`✕`) button**. Auto-apply commits the clear using the input's strategy; explicit-submit clears only the draft until submitted; Reset commits clearing all filters immediately.
- Persist effective filters, page number, and page size **in the URL (or equivalent shareable/back-navigable state)**; reset to page 1 whenever effective filters change.
- Persist sort state and multi-value filters in the URL as well; multi-tag selections default to OR semantics unless the domain specifies otherwise.
- For explicit-submit, right-align Search/Reset buttons on the same row as the inputs when space permits; for auto-apply, do not render a non-functional Search button.

Decision criteria and common rationalizations: [RATIONALES.md](RATIONALES.md).

## 3) Separate List / View / Edit

| Page | Allowed | Forbidden |
|---|---|---|
| **View** | Read-only details + sub-resource management (add/remove with confirmation and feedback); header actions: Edit / Delete / Back | Inline form editing primary fields on the View page |
| **Edit** | Form only + **Save / Cancel** | Delete, View, or unrelated actions on the Edit page |
| **List** | Search, pagination, row actions | Embedding the full edit form |

Post-save navigation must be intentional and tested by entry origin: editing from List returns to the exact prior List URL (preserving search, filters, sort, page, and page size); direct Edit returns to View. Create navigation (to View or to List page 1 with reset filters) must follow the documented project contract and be tested; never rely on `browser.back()`.

## 4) Dialogs and Destructive Actions

- Delete, deactivate, close, or hard-to-reverse approval actions must open a **confirmation dialog** first; never execute irreversibly on a single click.
- Name the **specific entity** (for example, `Delete user **Jane Doe**?`) and describe the real-world consequence in plain language.
- Confirmation button uses a **concrete action verb** (for example, `Delete user`), never generic `OK`.
- **No backend jargon in the UI:** never expose terms like soft-delete, revision/entity log, technical audit trail names, raw status codes, or stack traces. Translate to user-facing impact (for example, "will no longer appear in active lists") only when accurate and helpful. Compliance and auditing belong in the **backend and reports**, not confirmation dialogs.

## 5) Feedback and States

| State | Requirement |
|---|---|
| Full-page loading | Skeleton, spinner, or explicit loading message ("Loading...") |
| Section loading | Scoped skeleton or spinner for that section |
| Empty list | Empty state + permission-aware CTA |
| No search results | Distinguish clearly from a truly empty list, with a way to clear filters |
| Action pending | Disable trigger button + pending label ("Saving...", "Deleting...") |
| Success | **Toast/flash** naming the action and entity ("User saved"); never a bare "Success" |
| Failure | Visible toast or inline error message; **never fail silently** |

Showing a success message after redirect requires a **real flash mechanism** (session flash, query flag, or equivalent). **Never claim a post-redirect toast exists without a working mechanism.**

## 6) Forms and Errors

- Server form submissions return **UI-consumable state**: field-level errors, form-level errors, preserved input values, and success status.
- **Never throw an unhandled exception to a full-page error screen** for validation or user-fixable business errors.
- Reserve exceptions and HTTP 500 for genuine system/invariant failures (outages, bugs).
- Service layers may throw internal errors, but the **UI boundary must translate them into end-user messages first**.
- **Preserve user-entered values on error.**
- Reference related entities via **select or combobox controls**; **never ask users to type internal IDs**.
- Mark required fields clearly; pressing Enter in text inputs submits the form; disable submit while saving.
- Field error messages must not shift neighboring controls out of alignment; reserve or manage vertical layout consistently.
- Visible controls default to design-system components (select, combobox, date picker); use native controls only as an intentional decision that meets appearance and behavior standards (hidden inputs are exempt).

### Error Taxonomy

| Category | UI Placement |
|---|---|
| Field-level | Directly beneath the field |
| Form-level | Above the form near actionable controls |
| Row / inline action | Box or toast near the action with recovery guidance |
| Unauthorized / not found | Hide or disable proactively; if reached directly, handle via policy (403/404/redirect) |
| System error (production) | Generic end-user message ("Something went wrong. Please contact the administrator."); **never** internal error codes, raw SQL/ORM text, stack traces, or raw IDs |

## 7) Tables

- Sticky headers when scrolling tall tables; row hover highlights; horizontal scroll on overflow without breaking page layout.
- Format dates for the product's target locale in human-readable form (for example, localized calendar format such as Buddhist Era in Thai enterprise apps); never display raw ISO timestamps to end users.
- Format numbers consistently; give the Actions column enough width; use compact table controls matching the project's design system.
- Editable inline status controls use a compact action menu/dropdown whose trigger displays the current status; never use a generic placeholder like "Change status".

## 8) Permission-Aware Actions

- Unauthorized actions: **hide or disable** (when disabled, provide a brief reason).
- Always enforce permissions **server-side**; hiding UI buttons is not security.
- High-impact or hard-to-reverse state transitions require: confirmation, disabled pending state, success/failure feedback, server-side authorization, and backend history logging per project policy (without exposing technical audit jargon in UI copy).

## 9) Microcopy and Accessibility (a11y)

- Write clear end-user copy in the product's target language; **never** expose sprint notes, developer jargon, or internal identifiers.
- Associate every `<label>` with its input; icon-only buttons require accessible screen-reader text; focus outlines must be clearly visible.
- Announce dynamic loading, success, and error updates via live regions (`role="status"`, `role="alert"`, or framework equivalent).
- **Every clickable element must use `cursor-pointer`**. Do not rely on browser defaults (`<button>` defaults to arrow) or component library defaults (for example, Radix/shadcn `DropdownMenuItem`, `SelectItem`, `DropdownMenuSubTrigger`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioItem` default to `cursor-default`). Override to `cursor-pointer` on every genuinely clickable element; style destructive actions distinctly; keep primary/secondary hierarchy clear.

### Copy Examples

| Scenario | Example |
|---|---|
| Success | "User saved", "Document deleted" |
| Business error | "This reference number already exists", "Current status does not allow this action" |
| Delete confirmation | "Delete user **Jane Doe**? They will no longer appear in active lists." |
| System error | "Something went wrong. Please contact the administrator." |

---

## Reference Patterns and Cloning

When implementing in a real project:

1. Locate a **verified list / form / dialog** that already meets these standards and clone its structure.
2. If shared building blocks are missing (numbered pagination, page-size selector, input clear button, empty state, post-redirect flash), **build them during implementation** rather than claiming they already exist.
3. Follow the project's design system for tokens and sizing.

### Component Layering and Reuse

- Business-agnostic UI primitives live in the design-system layer; shared business components intentionally accept domain types/contracts; page-specific compositions live under their feature/page.
- Reuse shared behavior directly when entities differ only by copy/props; never create thin wrappers such as `DeletePostDialog` that add no new behavior and multiply maintenance points.
- Consolidate repeated styling/layout into semantic CSS classes and repeated structure/state/behavior into reusable components; keep page-level utility classes thin and targeted.

### Named-Reference Parity Gate

When the user designates a repo, starter, feature, or doc as a reference, complete these steps before implementing:

1. Verify the exact repository/path identity and reviewed revision.
2. Inspect the complete relevant tree (code, docs, ADRs); if the reference is docs-only, treat docs as the source and never claim code exists to copy.
3. Maintain a tracked parity matrix in the project with an inventory proving complete scope coverage. Classify every contract as `adopt`, `stack-native substitute`, or `explicitly excluded/superseded` (with owner approval).
4. Every `stack-native substitute` must pass the same external behavior test oracle as the reference intent, not merely install a package.
5. Re-verify the matrix against implementation and tests before shipping; any unclassified contract or missing evidence means work is incomplete. If the reference revision or approved decisions change, invalidate affected rows and re-review.

Cloning must preserve proven behavior, not merely visual appearance, and must never silently omit contracts across different stacks.

## Evidence Rule

Every `[x]` in [CHECKLIST.md](CHECKLIST.md) requires verifiable evidence: file path/line, test name, screenshot, or command output.
**Never** check off items based on "looks done".

## Minimum Tests (Core Forms and Flows)

- Invalid submit: entered values are preserved and field errors display inline.
- Success path: data is actually created/updated and verified through service or database layers.
- Business/duplicate error: displays inline in the form or near the action with no full-page error screen.
- Permissions: unauthorized buttons are hidden/disabled or rejected per policy.
- When browser testing is in scope: verify primary flows never bounce to a full-page error screen on validation failures.

---

## Red Flags: STOP and Fix Before Shipping

- Filter strategy has no cost/latency rationale, fires excessive requests, or varies inconsistently within the same menu without documented justification.
- Pagination is only Prev/Next or has a hardcoded non-standard page size (not defaulting to 10).
- List page only offers **"View"** and forces users into View before Edit/Delete.
- Confirmation dialog exposes **soft-delete / revision / audit / status code** jargon.
- Confirmation button says generic **"OK"** instead of a concrete verb.
- Validation throws an unhandled exception to a full-page error screen.
- Users are asked to type **raw internal IDs**.
- Save/delete completes **silently** without a real feedback mechanism.
- Unauthorized buttons are shown enabled and rely on failing after click.
- Edit form embedded on the View page, or Delete button placed on the Edit page.
- Client-side sorting of only the current page alongside server-side pagination.
- Multi-select checkboxes or batch mode toggles with no backend batch contract.
- Thin entity wrappers around shared dialogs/components with no new behavior.
- Named reference used without a pinned revision and parity matrix.
- "We'll polish later" or "good enough for MVP" used to waive any rule in this skill.

**Any red flag blocks shipping that screen until fixed.**

Full rationalizations under pressure and anti-patterns: [RATIONALES.md](RATIONALES.md).

## Quick Acceptance Paste

List work -> List + Search sections from [CHECKLIST.md](CHECKLIST.md)
Form work -> Form + Error handling sections
Delete/deactivate work -> Dialog / Destructive section
All work -> Applicable States & Feedback + Evidence rule
