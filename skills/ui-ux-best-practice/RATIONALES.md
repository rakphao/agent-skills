# Rationalizations & Anti-Patterns

> Load when an agent is tempted to lower standards under pressure (deadlines, MVP scope, authority).
> Core rules live in [SKILL.md](SKILL.md).

## Choose Filter Interaction by Cost and Workflow

| Mode | Behavior | Choose When |
|---|---|---|
| **Auto-apply** | Text inputs debounce before committing; finite selects commit immediately or coalesce briefly; effective filters persist in URL and reset to page 1 | Simple criteria, fast/lightweight queries, immediate feedback helps users, and request rate stays controlled |
| **Explicit-submit** | Users assemble draft filters across multiple controls, then click "Search" or press Enter to commit effective filters to URL and run the query | Multi-criteria combinations, large datasets, expensive queries, high latency, or users need to review criteria before querying |

**Debounce** delays commit after typing stops to reduce rapid requests. Debounce is an implementation mechanism for auto-apply, not justification for choosing auto-apply.

Treat filter interaction as a **surface contract**, not developer preference. Pages within the same menu should share commit behavior when query costs are comparable; any exception requires verifiable volume/performance/contract evidence recorded in acceptance or the parity matrix.

---

## Rationalizations

| Excuse | Reality |
|---|---|
| "Another page debounces, so let's copy it" | Choose by this surface's complexity, volume, query cost, and latency while keeping menu consistency; other pages are evidence, not a substitute for a contract. |
| "We have debounce, so requests won't flood" | Debounce reduces frequency but does not prove the query is cheap or that users do not combine multiple criteria; auto-apply requires acceptable latency/rate and a public-seam test. |
| "Adding a Search button is safer" | An unnecessary Search button adds friction and creates menu inconsistency; use explicit-submit only when a draft/commit boundary adds real value. |
| "Mention soft-delete in the dialog for compliance" | Compliance belongs in the backend and reports; **UI copy must be human-readable**. |
| "Only show a View button to reduce clutter" | Forcing users into View before Edit adds wasted clicks; View/Edit/Delete row actions are standard for lists. |
| "Throw an exception and let the error boundary catch it" | Full-page error screens look like a crash; business/validation errors must return structured form state. |
| "Post-redirect success feedback is hard, skip it" | Users should never guess whether a save worked; implement a real flash mechanism or an explicit fallback. |
| "No time for page size or empty states" | Blank tables and jumping pages generate support tickets; apply the checklist items relevant to the task. |
| "A lead/manager said to skip it" | This skill is the UI acceptance standard; surface conflicts explicitly and get an owner decision rather than quietly lowering quality. |
| "We have a reference, let's just glance at similar pages" | A reference is a contract, not a mood board; pin the revision, inspect the complete relevant tree, and maintain a parity matrix before implementing. |
| "Different stack, so we can skip this behavior" | Implementation may change, but the contract must be classified as a `stack-native substitute` or owner-approved exclusion; never silently omit it. |
| "Add checkboxes now and let users toggle batch mode" | Selection is a resource capability, not a user preference; render only when backend batch operations exist (starters may keep it disabled). |
| "A thin wrapper makes the name clearer" | Without new behavior, thin wrappers multiply maintenance across clones; pass props to the shared component directly. |
| "Browser Back should restore the previous page" | Navigation contracts must pass and validate return URLs/state intentionally; browser history does not guarantee save/redirect/direct-entry flows. |
| "The new package works, so the substitute is complete" | Package health does not prove behavioral parity; a `stack-native substitute` must pass the same behavioral test oracle as the original intent. |
| "The parity matrix passed earlier, reuse it" | When the reference revision or approved decisions change, affected rows expire and must be re-reviewed. |
| "Build, typecheck, and unit tests passed, so no need to inspect the rendered page" | These checks do not prove overflow, fonts, locale wrapping, or modal layout. Inspect affected visual/layout changes across target viewports; logic-only evidence must not be presented as visual proof. |
| "Add a quick toggle/button on the TV/display screen so we can test it" | Read-only displays must stay 100% control-free; test and control actions belong on operator surfaces or test harnesses, never on public signage or broadcast screens. |
| "Wrap every section in a rounded card so it looks neat" | Reflexive box-in-box cards create visual noise and waste viewport space, especially on mobile portals and 16:9 displays; pair with `gridgeist` and build hierarchy through typography, spacing, dividers, and bands first. |
| "Each API endpoint passed unit tests, so user flow is covered" | Isolated endpoint tests miss single-role login redirects, hidden menus, cross-role filter collisions (one role mutating another role's `pending` list), and background check-ins blocking live stage buttons. Walk the real cross-role journey end-to-end. |
| "Leave `gridgeist` to global rules; this skill only covers CRUD" | Rules can be edited or omitted per environment. Embedding the `gridgeist` companion pairing inside `ui-ux-best-practice` (and passing both in delegated worker briefs) guarantees both visual craft and behavioral rigor fire together across projects. |
| "Guided Playwright E2E passed 100%, so blind usability testing is redundant" | Guided E2E knows exact selectors, labels, and flows; it misses hidden wizard validation, misleading redirects, missing discoverable buttons, clipped inner tables, and confusing copy that a fresh-context blind tester catches immediately. |
| "`documentElement.scrollWidth <= innerWidth`, so desktop layout has no clipping" | Overflow-hidden table wrappers hide clipped right-hand action headers and narrow 5-line wrapped columns from page-level `scrollWidth`. Inspect rendered screenshots and table container geometry at 1280px explicitly. |
| "Reuse the refreshed `updated_at` prop after a conflict so the user can retry cleanly" | Copying a newer server timestamp into stale form inputs lets Tab B overwrite Tab A's saved changes on the second click. Lock resubmission on conflict and force reload before retrying. |
| "Add `OR view-all` to the policy so the Export button appears for the officer" | Never silently widen authorization to fix a missing button or test failure. Confirm whether the permission is intentionally separate, and strip sensitive fields server-side from Inertia/page props rather than hiding them only in React. |
| "Open the confirmation modal first and let server validation catch missing fields" | Asking users to confirm an incomplete submission wastes clicks and hides inline field errors behind a modal. Validate required fields before opening confirmation dialogs. |
| "Write the embedded user guide in parallel to save time" | Early guides go stale after usability fixes, leak screenshots of unpolished UI, and risk contaminating blind usability tests. Author and screenshot guides only after UX remediation passes blind retesting. |

## Anti-Patterns

- Checking a sidebar link while leaving dashboard/contextual links with different tab or shell behavior.
- Treating a logo change as complete while favicon, tab title, or deployed cached assets still show the old brand.
- Calling a scripted click path a blind test, or presenting an agent walkthrough as human usability research.
- Reporting local tests as deployment or production browser verification without matching artifact/environment evidence.
- Removing relevant stale-data or quotation-version checks in the name of smooth UX; preserve financial/authorization correctness and provide recovery.
- Making one project's standalone/new-tab manual preference a universal layout rule.

- Choosing auto-apply vs explicit-submit by per-page whim without cost/latency evidence or undocumented menu inconsistency.
- List tables showing only "View" and blocking direct Edit/Delete.
- Embedding an edit form on the View page.
- Deleting without confirmation, or exposing "soft-delete" jargon in confirmation dialogs.
- Silent saves with no visible feedback.
- Asking users to type raw internal IDs in text fields.
- Exposing developer/sprint notes in end-user UI.
- Throwing unhandled exceptions for validation errors.
- Leaking internal error codes or stack traces to end users.
- Sorting only the current page's rows while using server-side pagination.
- Rendering multi-select checkboxes or batch toggles without backend batch support.
- Creating thin `Delete*Dialog` wrappers that only swap text.
- Mixing business-model components into UI primitives without clear layering.
- Using a named reference repository without pinning its revision and maintaining a parity matrix.
- Declaring visual/layout work verified from build/typecheck/unit tests without inspecting rendered output on target viewports.
- Placing interactive buttons, debug toggles, or admin links on read-only displays (TV/LED/kiosk), or leaking internal links/jargon onto end-user portals.
- Wrapping every block in bordered rounded cards by reflex instead of intentional composition and typography.
- Letting one role's intermediate check-in/confirmation overwrite a primary status that another role filters on, or blocking live critical triggers on unrelated background revisions.
- Stopping verification at single-endpoint tests without walking login-to-DB cross-role user flows.
- Relying on guided E2E alone for major redesigns without fresh-context blind usability trials, or writing embedded manuals before blind UX remediation finishes.
- Opening confirmation dialogs before validating required form fields, relying on hidden HTML5 `required` inside multi-step/tabbed forms, or adopting refreshed server `updated_at` props into stale forms after a conflict.
- Silently widening authorization (`OR view-all`) to surface a missing UI button, or shipping sensitive fields in server props while only hiding them in client components.
- Checking only page-level `overflowX` while ignoring clipped inner tables at 1280px, low-contrast alert banners, raw translation/event keys, or untranslated breadcrumbs/`<select>` options on locale switch.
- Hotlinking external official logos, boxing transparent brand emblems inside arbitrary rounded squares, or leaving dark-mode remnants after disabling dark mode.
