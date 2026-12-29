# UI/UX Acceptance Checklist: Web Apps, Admin / CRUD & Operational Flows

> **Owner Acceptance Standard:** Pair with [SKILL.md](SKILL.md) (and **`gridgeist`** whenever available for visual direction and layout composition). Whenever creating or reviewing UI screens, load this checklist automatically and apply every item in the relevant sections as acceptance criteria. Agents may not drop items unilaterally; escalate conflicts to the owner. Every `[x]` must attach verifiable evidence (file path/line, test name, screenshot, or command output).

## List Page
- [ ] Top Search / Filter section exists (see Search / Filter Bar) and works end-to-end
- [ ] Pagination is **numbered** (not just Previous/Next)
- [ ] **Page size selector** defaults to **10** with 10 / 20 / 50 options
- [ ] Displays **total count and visible range** (e.g., "1-10 of N")
- [ ] Each row has **View / Edit / Delete (or Deactivate)** actions without forcing users into View first
- [ ] **Row title/name links to the View page**
- [ ] Unauthorized actions are **hidden or disabled** (not failing on click)
- [ ] No data shows an **empty state + CTA** (never a blank table)
- [ ] Filter, page, and page size state is shareable/back-navigable (e.g., in URL)
- [ ] Server-side sorting uses a field whitelist; URL persists sort field/direction and header shows active direction
- [ ] Zebra rows and hover states are clear; status/date/action columns fit content and right-aligned actions stay on one line when space allows
- [ ] Page-size selector is grouped with pagination and its popup is never clipped by container or viewport edges
- [ ] Row selection checkboxes render only when backend capability confirms a real batch operation; no user-facing toggle to enable batch mode

## Search / Filter Bar
- [ ] Strategy is explicitly declared as **auto-apply** or **explicit-submit** with complexity/volume/query-cost/latency evidence; pages in the same menu stay consistent or document a verified exception
- [ ] Auto-apply: text inputs debounce, finite selects commit/coalesce without request storms, and effective filter changes reset to page 1
- [ ] Explicit-submit: drafts do not mutate URL/query until clicking **"Search"** or pressing Enter; submission resets to page 1
- [ ] **"Reset"** button clears all fields and returns to page 1
- [ ] **Every filter has a visible label** (not placeholder-only)
- [ ] Text search inputs include an inline **`✕` clear button**; clearing follows the strategy's commit semantics, and Reset commits immediately
- [ ] Changing effective filters resets to page 1
- [ ] URL stores sort and multi-value filters; AND/OR semantics match domain rules
- [ ] Explicit-submit right-aligns Search/Reset on the input row when space permits; auto-apply omits non-functional Search buttons

## View Page
- [ ] Details are **read-only** (no inline form editing primary fields)
- [ ] Sub-resource management is clearly separated with **Add (selector) / Remove (confirmation) / Feedback**
- [ ] Header includes **Edit / Delete (Deactivate) / Back**
- [ ] Header Delete/Deactivate opens a **confirmation dialog**

## Edit Page
- [ ] **Form only** + **Save / Cancel** buttons (no unrelated actions)
- [ ] Edit entered from List returns to the exact List URL (search/filter/sort/page/page size) on Save/Cancel; direct Edit returns to View unless an approved project contract specifies otherwise
- [ ] Staff/operator actions on end-user records redirect back to the staff surface with feedback (never into the end-user edit wizard)
- [ ] Create success/cancel destinations follow a documented, owner-approved project contract and are tested

## Form (All Forms)
- [ ] Returns structured UI state with inline field errors; **never throws unhandled exceptions for validation**
- [ ] **Preserves entered values on error**
- [ ] Validation and business errors return UI-displayable state (field-level / form-level / success)
- [ ] Internal error codes are mapped to clear end-user messages before reaching the UI
- [ ] Related entities use **select/combobox**, never raw ID text entry
- [ ] Required fields are clearly marked; multi-step/tabbed forms never rely on hidden HTML5 `required` attributes and automatically route validation failures to the first offending step/tab with visible summary and inline errors
- [ ] Optimistic-lock / stale-write conflicts lock resubmission until reload (never silently adopt refreshed server `updated_at`/ETag props into stale form inputs)
- [ ] **Submit button disables while pending** with pending copy ("Saving..."); Enter submits
- [ ] Post-redirect success feedback uses a real flash mechanism or documented fallback (never claimed without implementation)
- [ ] Inline field errors do not misalign adjacent controls
- [ ] Visible select/combobox/date/datetime inputs use design-system components; any native control has a recorded rationale (hidden inputs exempt)

## Error Handling
- [ ] Field errors render beneath their respective fields
- [ ] Form-level errors render above the form
- [ ] Row-action errors render near the action with recovery guidance
- [ ] Permission-gated actions are hidden/disabled proactively; direct hits follow policy (403 / 404 / redirect)
- [ ] Production system errors never expose stack traces or internal codes to users
- [ ] Stateless form submission is used only when no validation/business errors need in-place user correction

## Dialog / Destructive Actions
- [ ] Opens confirmation dialog before destructive execution (never single-click irreversible)
- [ ] **Pre-modal validation:** validates required fields and renders inline errors before opening confirmation dialogs
- [ ] **Names the specific entity** + plain-language consequence; confirm button uses a concrete verb ("Delete user")
- [ ] **No backend/technical jargon** (soft-delete, audit, revision, status code) in UI copy
- [ ] High-impact actions disable while pending and report success/failure
- [ ] High-impact actions enforce server-side authorization and log history per project policy on success

## States & Feedback
- [ ] **Loading** shows spinner/skeleton/loading text on every page or async section
- [ ] **Error** reports an understandable cause (never silent)
- [ ] **Success** displays toast/flash naming what succeeded (e.g., "User saved")
- [ ] Every empty list or section renders an empty state
- [ ] No-results search state is distinct from a truly empty list and offers a way to clear filters
- [ ] Failed actions never fail silently and never bounce user-fixable errors to a full-page error screen

## Surface Separation & Composition (Paired with `gridgeist`)
- [ ] Affected entry points inventoried and checked: sidebar, dashboard, contextual/detail links, and direct URLs
- [ ] Customer/staff/help/print layouts match their audience; tab behavior and return destination are intentional and preserve unsaved input/navigation state
- [ ] Brand changes cover applicable favicons, touch icons, tab titles, login/error/print surfaces; deployed asset identity and cache behavior checked after authorized deployment
- [ ] **`gridgeist`** invoked alongside this skill (when available) as sole visual-direction owner (not blended with `frontend-design`), and both skills named in delegated UI worker briefs
- [ ] Brand/CI provenance recorded (official vs contrast-adjusted tokens separated); approved logos self-hosted and transparent emblems rendered cleanly without arbitrary rounded-square boxes; Light-only vs Light+Dark confirmed and enforced end-to-end (SSR/HTML/middleware/storage/settings) when dark mode is disabled
- [ ] Non-interactive displays (TV / LED / kiosk / signage) contain **zero** interactive controls, test buttons, links, or admin chrome
- [ ] Public / end-user portals expose only audience-relevant copy, timestamps, and links (no operator links, redundant "no login required" notices, or internal snapshot timestamps); promotional banners yield during active search
- [ ] Layout establishes hierarchy via alignment, spacing, typography, full-width bands, and dividers rather than reflexive box-in-box rounded cards
- [ ] Target-language fonts load cleanly without unintended fallback and line breaks read naturally across breakpoints

## Rendered Visual Inspection (Required for Affected Visual/Layout Changes)
- [ ] Rendered in a real browser / Playwright across target viewports (mobile ~375px, desktop 1280px+, and `1920x1080` for 16:9 displays) with visual evidence inspected
- [ ] Zero page-level (`scrollWidth <= clientWidth`) AND zero **inner-container / data-table clipping** at desktop `1280px+` (action headers intact, name columns not squeezed into 4-6 narrow lines), no clipped text/URLs, and no clipped popovers or dialogs
- [ ] Alert, validation-summary, and status banners meet readable contrast (target WCAG 2.2 AA `>= 4.5:1`)
- [ ] Zero broken images (`naturalWidth > 0`) and zero 404 static/media/font assets
- [ ] Locale switch sweep verified across breadcrumbs, sidebar, user menu, modal close buttons, `<select>` options, and auth/validation errors (zero raw translation/event keys)
- [ ] Zero console errors, uncaught page errors, or failed network requests during normal interaction
- [ ] Observed viewports, flows, and remaining untested gaps reported honestly (never claim "verified" from build/unit tests alone)

## User Flow & Cross-Role Verification
- [ ] Affected primary roles walked end-to-end: login -> landing redirect -> visible navigation -> task completion -> reload & authorized persistence verification; shared changes cover all affected roles
- [ ] Cross-role actions preserve the domain meaning of operational flags and primary statuses, keeping work discoverable in downstream filters without assuming a schema change
- [ ] Canonical item/winner ordering remains intact when filtering or searching
- [ ] Unrelated updates avoid false conflicts; relevant stale changes (including money, versions, permissions, capacity, stock) are safely rejected with input preservation and recovery, and two-tab stale-edit conflicts reject silent overwrite until reload
- [ ] Sensitive detail fields are stripped from server page props per permission (not merely hidden in client UI), and missing buttons are never "fixed" by silently widening policies without owner approval

## Evidence & Release Status
- [ ] Functional tests, inspected visual evidence, and blind walkthrough results are distinguished; logic-only changes do not claim visual proof
- [ ] When required, blind participant receives ONLY role, goal, starting URL, synthetic credentials, synthetic fixtures, and constraints (no code/routes/manuals); separate product defects from harness limitations, fix confirmed P0/P1/P2 friction and retest fresh, label agent runs as proxy testing, and author/screenshot embedded manuals only after blind tests pass
- [ ] Focused checks run during edits; justified broader checks/review run on stable artifacts at project cadence, with affected rechecks after fixes
- [ ] Changed/tested/deployed/runtime-verified status identifies revision/build, environment, roles, viewports, proof, and unverified gaps; local/HTTP evidence is not claimed as a production browser journey
- [ ] Relevant artifact changes invalidate affected verification; completion notes reflect only proven status

## Minimum Tests (Core Forms / Primary Flows)
- [ ] Invalid submit preserves values and renders field errors
- [ ] Success path persists real creation/update
- [ ] Business/duplicate error renders inline in the form or near the action
- [ ] Permission test verifies unauthorized buttons are hidden/disabled or rejected
- [ ] When browser tests are requested: primary flows never hit a full-page error screen on validation failures

## Microcopy & Accessibility (a11y)
- [ ] End-user copy in the product's target language; **no dev/internal text, raw translation/event keys, collapsed generic audit entity labels, or raw IDs** exposed; avatar initials handle locale scripts and parentheses cleanly
- [ ] Dates formatted for the target locale in human-readable form (never raw ISO timestamps)
- [ ] Labels bound to inputs; icon-only buttons have screen-reader text; focus states are clearly visible
- [ ] Dynamic loading/success/error states announce via live regions (`role="status"` / `role="alert"` or equivalent)
- [ ] **Every clickable element uses `cursor-pointer`** (including `<button>`, row actions, menu/select items, tabs, clickable checkbox/switch labels; override browser and Radix/shadcn `cursor-default`); destructive buttons use destructive styling
- [ ] Sizing and tokens follow the project's design system

## Cloneability & Named-Reference Parity
- [ ] UI primitives, shared business-model components, and page-specific compositions are cleanly layered
- [ ] No thin entity wrappers around shared behavior without genuinely new behavior
- [ ] Repeated styles/layouts consolidate into semantic classes; repeated structure/state/behavior consolidates into reusable components
- [ ] Reference identity/revision is pinned with an inventory proving complete relevant tree/code/docs/ADR inspection
- [ ] Tracked parity matrix classifies every contract as `adopt`, `stack-native substitute`, or `explicitly excluded/superseded` with evidence; substitutes pass an equivalent behavioral test oracle
- [ ] When reference revision or approved decisions change, affected rows are invalidated and re-reviewed; no unclassified gaps remain
