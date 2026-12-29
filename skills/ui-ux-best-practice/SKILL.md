---
name: ui-ux-best-practice
description: >
  Use whenever building, scaffolding, implementing, reviewing, or refactoring
  web UIs, especially CRUD/admin screens (list, view, edit, form, table,
  dialog, search/filter, pagination, row actions, permissions, destructive
  actions), end-user portals, dashboards, or read-only displays (TV/kiosk);
  also use for UI/UX acceptance criteria, visual inspection, and end-to-end
  user-flow testing (Thai triggers: "มาตรฐาน UI/UX", "ตรวจหน้า CRUD",
  "รีวิวหน้า admin", "รีวิว UX/UI"). Always pair with `gridgeist` when
  available in the runtime so visual direction and behavioral contracts run
  together automatically.
---

# UI/UX Best Practice: Web Apps, Admin / CRUD & Operational Flows

UI and behavioral acceptance standards for **admin / CRUD screens, end-user portals, dashboards, and read-only displays** used by non-developer staff, operators, and end users.

**Core principle:** Every screen must be **human-readable, audience-appropriate, recoverable from mistakes, visually verified on rendered viewports, and tested end-to-end across user roles**. When a verified reference page or component exists in the project, **clone that proven pattern** rather than inventing new UX per module.

**Every rule below is mandatory and cannot be trimmed unilaterally.** Excuses such as "MVP / polish later / build passed / senior said so" do not waive these rules.

This skill is the **Owner Acceptance Standard** for UI behavior and operational quality, independent of framework or component library. When triggered, load [CHECKLIST.md](CHECKLIST.md) and apply every applicable section as automatic acceptance criteria. Agents may not drop items on their own; if a real-world constraint conflicts, report the conflict and let the owner decide. Exceptions apply only when the owner explicitly overrides them for the current task.

## Mandatory Companion Pairing: `gridgeist`

When **`gridgeist`** is available in the runtime and the task creates, redesigns, polishes, or visually reviews any screen (admin, portal, dashboard, or display), **invoke `gridgeist` immediately alongside this skill** without waiting for a separate rule or user prompt. Keep **`gridgeist` as the sole visual-direction owner** (do not blend it with another broad visual-design skill such as `frontend-design`). When delegating UI work to workers or subagents, name both `ui-ux-best-practice` and `gridgeist` explicitly in the task brief so visual alignment and behavioral contracts carry through.

Keep ownership boundaries crisp so the two skills reinforce each other without conflict:

| Skill | Owns |
|---|---|
| **`gridgeist`** | Visual direction, brand/CI fidelity, composition, hierarchy, anti-slop (avoiding reflexive box-in-box cards), typography, spacing rhythm, and responsive recomposition |
| **`ui-ux-best-practice`** | Behavioral and operational contracts: CRUD/list/form mechanics, surface boundaries, cross-role workflows, error recovery, permissions, microcopy, rendered inspection, and end-to-end user-flow verification |
| **`risk-based-testing`** | Verification depth and public test seams, when available |
| **`playwright-ui-e2e`** | Repository-owned browser test execution and artifact/data safety, when applicable |

For an application workflow reached through `gridgeist`, also apply this skill's behavioral acceptance criteria. Static brand work can remain with `gridgeist` alone. Companion routing never grants browser access, installs, production writes, or deployment authority.

If `gridgeist` is not installed in the runtime, apply Section 10 and the Rendered Visual Inspection Gate in this skill directly (or pair with `frontend-design` when available).

## When to Use / Not Use

**Use:** Admin/CRUD list, view, edit, form, table, dialog, and search screens; operational consoles; end-user portals and read-only displays (TV/LED/kiosk); kickoff acceptance criteria; UI/UX and user-flow reviews.

**Not:** Purely static brand/marketing landing pages with no application workflow or operational data (let `gridgeist` lead alone).
**Not:** Design tokens, color palettes, or typography scales (owned by the project's design system and `gridgeist`).

**Supporting files:** [CHECKLIST.md](CHECKLIST.md) (acceptance criteria) and [RATIONALES.md](RATIONALES.md) (disallowed excuses and anti-patterns).

## Routing

| Situation | Action |
|---|---|
| Any UI creation, redesign, or visual review | Pair with **`gridgeist`** immediately (when available) + apply applicable sections of this skill and [CHECKLIST.md](CHECKLIST.md) |
| Main list / CRUD page | Apply Sections 1-9 + Rendered Inspection + User Flow Verification |
| Sub-table / sub-resource inside a detail page | Require empty state, permission-aware actions, and pending/error feedback; numbered pagination is optional for small datasets |
| End-user portal or read-only display (TV / LED / Kiosk) | Pair with **`gridgeist`** + apply Section 10 (Surface Archetypes), Section 9 (Microcopy/a11y), Rendered Inspection, and User Flow Verification |
| Tokens, colors, fonts, visual composition | Defer to **`gridgeist`** and the project's design system; this skill governs behavior, surface hygiene, and verification |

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

Post-save navigation must be intentional and tested by entry origin: editing from List returns to the exact prior List URL (preserving search, filters, sort, page, and page size); direct Edit returns to View. Create navigation (to View or to List page 1 with reset filters) must follow the documented project contract and be tested; never rely on `browser.back()`. **Persona-safe post-action redirects:** staff/operator actions on an end-user record (such as returning a request for correction) must land back on the staff surface with confirmation feedback rather than redirecting staff into the end-user edit wizard.

## 4) Dialogs and Destructive Actions

- Delete, deactivate, close, or hard-to-reverse approval actions must open a **confirmation dialog** first; never execute irreversibly on a single click.
- **Pre-modal validation:** validate all required fields and display inline field errors **before** opening a confirmation dialog; never open a "Confirm?" modal while required form fields are missing or invalid.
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
- **Multi-step and tabbed form validation routing:** never rely on native HTML5 `required` attributes inside hidden steps or inactive language/section tabs (browsers silently block submit without surfacing the field). On validation failure, display a form-level summary and **automatically navigate to the first step/tab containing an error** with visible inline field errors.
- **Optimistic-lock / stale-write conflict guard:** bind version tokens (`expected_updated_at` / ETag) to the record snapshot loaded into the form, advancing the token only on a successful save or full reload. On a conflict error, never overwrite the form's token with refreshed server props to allow silent resubmission of stale inputs; show a clear conflict banner and require reload before resubmitting.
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
- Map audit/action-log event keys and entity/target types to distinct human-readable labels in the target locale; never leak raw dot-separated event keys or collapse multiple entity types into one repeated generic label in filters or tables.
- Format numbers consistently; give the Actions column enough width; use compact table controls matching the project's design system.
- Editable inline status controls use a compact action menu/dropdown whose trigger displays the current status; never use a generic placeholder like "Change status".

## 8) Permission-Aware Actions

- Unauthorized actions: **hide or disable** (when disabled, provide a brief reason).
- Always enforce permissions **server-side**; hiding UI buttons is not security. **Strip sensitive fields from server-rendered page props** (for example, payment references, proof links, or internal notes) whenever the viewer lacks permission for that capability rather than only hiding them in client components.
- **No silent permission widening:** when a user or tester cannot see an action button, verify whether the capability is intentionally separated before changing authorization; never broaden a policy (for example, `OR view-all`) to make a button appear without explicit owner approval.
- High-impact or hard-to-reverse state transitions require: confirmation, disabled pending state, success/failure feedback, server-side authorization, and backend history logging per project policy (without exposing technical audit jargon in UI copy).

## 9) Microcopy and Accessibility (a11y)

- Write clear end-user copy in the product's target language; **never** expose sprint notes, developer jargon, raw translation keys (such as `auth.failed`), or internal identifiers.
- **Locale-complete UI & initials:** when supporting multiple UI locales, verify every chrome surface on switch (breadcrumbs, sidebar, user menu, dialog close controls, native `<select>` options, and auth/validation errors). Handle locale-specific scripts and parenthetical suffixes cleanly in avatar initials and truncation helpers.
- Associate every `<label>` with its input; icon-only buttons require accessible screen-reader text; focus outlines must be clearly visible. Verify readable contrast (target WCAG 2.2 AA `>= 4.5:1`) on alert, validation-summary, and status banners — not only primary buttons.
- Announce dynamic loading, success, and error updates via live regions (`role="status"`, `role="alert"`, or framework equivalent).
- **Every clickable element must use `cursor-pointer`**. Do not rely on browser defaults (`<button>` defaults to arrow) or component library defaults (for example, Radix/shadcn `DropdownMenuItem`, `SelectItem`, `DropdownMenuSubTrigger`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioItem` default to `cursor-default`). Override to `cursor-pointer` on every genuinely clickable element; style destructive actions distinctly; keep primary/secondary hierarchy clear.

### Copy Examples

| Scenario | Example |
|---|---|
| Success | "User saved", "Document deleted" |
| Business error | "This reference number already exists", "Current status does not allow this action" |
| Delete confirmation | "Delete user **Jane Doe**? They will no longer appear in active lists." |
| System error | "Something went wrong. Please contact the administrator." |

## 10) Surface Archetypes, Composition Hygiene & Multi-Role Operations

- **Non-Interactive Displays (TV / LED / Kiosk / Digital Signage):** Keep strictly read-only. Omit all interactive buttons, test toggles, links, and admin chrome. Design explicitly for the target aspect ratio and viewing distance (for example, `1920x1080` 16:9).
- **Public / End-User Portals:** Show only copy, timestamps, and links relevant to the end user's task. Omit internal operator links, redundant system explanations (such as "no login required"), and internal snapshot timestamps; hide promotional banners during active search so results appear immediately.
- **Hierarchy Before Boxes:** Establish structure with alignment, spacing, typography, full-width bands/ribbons, and subtle dividers first. Reserve bordered cards for genuinely distinct interactive containers instead of wrapping every block in rounded boxes by reflex.
- **Brand / CI Provenance & Theme Completeness:** Record official brand/CI sources separately from contrast-adjusted UI tokens (never present invented hex codes as official CI). Self-host approved logo assets instead of hotlinking external origins, render transparent emblems cleanly without wrapping them in unnecessary rounded-square frames, and confirm **Light-only vs Light+Dark** with the owner up front. When dark mode is disabled, enforce light mode end-to-end across SSR/HTML init scripts, middleware, client hooks, CSS, and settings (clearing stale dark cookies/storage) rather than only hiding a toggle.
- **Verified Locale Typography & Line Wrapping:** Confirm target-language fonts (for example, Thai + Latin) load from verified/self-hosted sources without unintended fallback, and verify deliberate line breaks with zero clipping or overflow.
- **Cross-Role Discoverability:** Preserve the distinct meaning of intermediate operational flags and primary workflow status so one team's action does not unexpectedly hide work from another team's filters. Follow the canonical domain model; this UX rule alone does not require a schema change.
- **Relevant Concurrency Protection:** Avoid false conflicts from unrelated background changes, but preserve stale-data checks for relevant changes, especially amounts, quotation versions, permissions, capacity, and stock. Use the project's transaction/concurrency contract; never remove version checks merely to keep a button working. On a real conflict, explain what changed, preserve entered values, and offer a safe refresh/review/retry path.

### Entry Points, Help Surfaces, and Brand Coverage

- Inventory affected destinations and their callers: sidebar, dashboard, contextual/detail links, and direct URLs. Verify the declared behavior at every applicable entry point, not just the first link found.
- Choose customer, staff, help, and print layouts by audience and task. Help need not inherit an admin shell. Record same-tab/new-tab behavior and return destination; preserve the original form's unsaved input and navigation state. These are project decisions, not a universal new-tab rule. If a new tab is required, use a real accessible link with appropriate opener isolation and make the behavior understandable.
- Brand changes include applicable favicon formats, touch icons, tab titles, login/error screens, and print surfaces. Inspect the actual icon/title/rendered assets, and after an authorized deploy verify deployed asset identity and cache behavior. HTTP 200 alone does not prove the intended brand is visible.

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

## Evidence Rule & Rendered Visual Inspection Gate

Every `[x]` in [CHECKLIST.md](CHECKLIST.md) requires verifiable evidence: file path/line, test name, screenshot, or command output.
**Never** check off items based on "looks done" or assume build/unit tests prove visual quality.

**Mandatory Rendered Visual Inspection for affected visual/layout changes (before reporting them complete or deploying):**

Logic-only changes may use focused functional evidence when it proves the affected contract; do not claim visual verification from it. Choose relevant viewports and roles by impact. A rendered inspection is not a mandate to run a full E2E suite after every edit.

Inspect the rendered screen in a real browser (or Playwright screenshot + DOM geometry audit) across representative target viewports (mobile ~375px, desktop 1280px+, and `1920x1080` for 16:9 displays):

1. **Zero Overflow, Inner Clipping & Readable Contrast:** Confirm both page-level (`scrollWidth <= clientWidth`) and **inner-container / data-table widths** (especially at desktop `1280px`) have zero clipped headers/action columns and do not squeeze name columns into 4-6 narrow wrapped lines; verify no popovers/dialogs clip at viewport edges, target-language line breaks read naturally, and alert/validation banners meet WCAG 2.2 AA contrast.
2. **Verified Assets, Fonts & Locale Switching:** Confirm zero broken images (`naturalWidth > 0`), zero 404 assets, target fonts actually rendered, and switching UI locales updates breadcrumbs, menus, `<select>` options, modal controls, and auth/validation errors with zero raw translation keys.
3. **Zero Runtime Errors:** Confirm zero browser console errors, uncaught page errors, or failed network requests.
4. **Honest Reporting:** Separate observed rendered evidence (viewports, flows, screenshots) from what was only inferred or remains untested.

## Minimum Tests & End-to-End User Flow Verification

### Core Form & Contract Tests

- Invalid submit: entered values are preserved and field errors display inline.
- Success path: data is actually created/updated and verified through service or database layers.
- Business/duplicate error: displays inline in the form or near the action with no full-page error screen.
- Permissions: unauthorized buttons are hidden/disabled and server endpoints reject unauthorized calls.
- When browser testing is in scope: verify primary flows never bounce to a full-page error screen on validation failures.

### End-to-End User Flow & Cross-Role Walkthrough

- **Persona Journey:** Exercise affected primary roles from login -> landing redirect -> visible menu/navigation -> completing the primary task -> reload and authorized persistence verification (catches single-role users landing on forbidden pages or missing navigation). For shared navigation/auth changes, include all affected roles; do not repeat unrelated journeys for a narrow change.
- **Cross-Role State & Filter Integrity:** When multiple roles share records, walk the combined sequence end-to-end and verify that Role A's action leaves records discoverable under Role B's default filters and preserves canonical numbering/order even during search.
- **Concurrent / Live Resilience:** Verify unrelated updates avoid false conflicts while relevant stale changes are rejected safely, with preserved input and recovery guidance.

### Evidence, Blind Walkthrough, and Release Claims

- Keep automated functional tests, inspected rendered output, and blind task walkthroughs separate. Each answers a different question; a passing scripted path does not prove discoverability.
- When a blind walkthrough is requested or required by acceptance criteria, give the participant ONLY a role, goal, starting URL, synthetic credentials, synthetic input fixtures, and constraints — no source code, routes, click instructions, or user manuals. Record completion, confusion, wrong turns, and recovery; explicitly separate **product defects** from **test-harness limitations**; fix confirmed P0/P1/P2 friction and retest affected flows in a fresh blind session without revealing prior fixes. Identify whether the participant is an agent or a person; agent results are proxy testing, not human usability research. When embedded user manuals are in scope, **author and screenshot them only after UX fixes pass blind testing** so manuals never mask confusing UI.
- Run focused checks while editing. Once the artifact is stable, run the justified broader gate and independent review at the project's cadence. Where no cadence exists, use one final review when warranted; fix blocking findings together and rerun affected checks without automatically reopening review.
- Report `changed`, `tested`, `deployed`, and `verified on runtime` separately, tied to the revision/build, environment, roles, viewports, and observed scope. Mark missing proof as unverified. Local success, server-side rendering, or a production HTTP response cannot stand in for an authenticated production browser journey.
- Changes to relevant behavior/build invalidate affected verification; documentation-only changes need a semantic check. Update completion notes only to the status actually proven, and honor any project requirement to wait for deployment before reporting resolution.

---

## Red Flags: STOP and Fix Before Shipping

- Visual/layout UI work executed without pairing `gridgeist` (when available, as sole visual-direction owner), without carrying both skills into delegated worker briefs, or without inspecting rendered screenshots across target viewports.
- Reporting visual/layout work "verified" from build, typecheck, API unit tests, or guided E2E alone without rendered inspection (including inner-table clipping and alert contrast).
- Opening a confirmation dialog before validating required form fields, relying on hidden HTML5 `required` inside multi-step/tabbed forms, or overwriting a stale form's version token from server props after an optimistic-lock conflict.
- Staff actions redirecting into end-user edit pages, silently widening permissions (`OR view-all`) to make a button visible, or sending sensitive fields in server page props while only hiding them in client components.
- Hotlinking external official logos, wrapping transparent emblems in arbitrary rounded-square frames, claiming invented hex colors as official CI, or leaving partial dark-mode remnants after disabling dark mode.
- Raw translation keys (`auth.failed`), raw event keys, repeated generic entity labels in audit filters, or untranslated breadcrumbs/`<select>` options after locale switching.
- Writing embedded user manuals before blind usability remediation finishes, or handing manuals to blind testers during trials.
- Interactive buttons, test toggles, or admin links placed on a read-only display (TV / LED / kiosk), or operator links/technical notices leaked onto an end-user portal.
- Reflexive box-in-box rounded cards where spacing, dividers, or typographic hierarchy would serve better, or unverified locale typography / clipped / overflowing text.
- Claiming affected persona journeys or cross-role interactions are verified from isolated endpoint tests alone.
- One role's intermediate confirmation mutating a primary status and hiding records from another role's active filter, or unrelated background revisions blocking a live critical action.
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
Portal / Display / Multi-role work -> Surface Separation + Rendered Visual Inspection + User Flow Verification
All work -> Applicable companion routing + States & Feedback + Evidence rule; visual/layout work also requires Rendered Visual Inspection
