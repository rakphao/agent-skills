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

## Anti-Patterns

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
