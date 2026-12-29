---
name: playwright-ui-e2e
description: Use when a repository already has Playwright tests or the user explicitly asks to create, change, debug, or run repo-owned Playwright tests, configuration, traces, screenshots, or visual-regression workflows. Do not use for general browser interaction when a native browser surface is available.
---

# Playwright UI + E2E

Use this skill for repository-owned Playwright tests and their artifacts. It governs proof cost, permission, authentication, and data safety; it is not the default controller for one-off browser interaction.

## Browser routing

Tool preference explicitly chosen by the user, developer, or verified project policy wins all routing defaults below.

| Situation | Default when no preference exists |
|---|---|
| One-off navigation, inspection, screenshot, or existing signed-in session | Connected Chrome extension or runtime-native browser |
| Repo Playwright spec/config/fixture/CI work | Repository Playwright setup |
| Repeatable regression, cross-browser coverage, trace, or committed baseline | Playwright |
| Static, unit, or integration evidence already proves a nonvisual contract | Stop there unless acceptance criteria require browser proof; these checks do not prove rendered layout or discoverability |

The first time both connected Chrome/native browser and Playwright can answer an ambiguous task, offer the developer a concise choice:

- **Existing Chrome session** — faster and preserves login state.
- **Playwright** — repeatable and suitable for tests/CI.

Reuse that preference for the current work; do not ask again unless the task or developer preference changes.

## Cost and permission contract

- Do not run Playwright merely because UI code changed.
- Strongly prefer fast component/unit tests (e.g. Vitest) for utility logic, isolated components, validation rules, or low-impact UI changes to minimize token consumption and runtime overhead.
- Prefer one targeted spec or test title over a broad suite.
- An exact targeted, read-only run requested by the user may run without asking again.
- Ask before a broad/full suite, materially slow run, package/browser installation, unknown target, external service, seed/reset, or data-writing flow unless that exact scope is already authorized.
- Permission to run a test does not authorize additional login setup, installation, seed/reset, external services, or writes to an unverified environment.
- Treat production and unknown targets as read-only until state-changing work is explicitly authorized.
- After failure, inspect the existing error and artifacts and form a concrete hypothesis before rerunning.

## UI acceptance and evidence boundaries

When available, use `risk-based-testing` to choose depth and `ui-ux-best-practice` for application acceptance criteria; `gridgeist` owns visual direction. An affected layout needs inspected rendered evidence, but this can be a focused screenshot/geometry check rather than a full E2E suite. Logic-only edits do not automatically require a browser run. All tool and environment authorization gates still apply.

For navigation changes, enumerate sidebar, dashboard, contextual links, and direct URLs. Assert the intended destination, same/new-tab behavior, preserved original page/input state, audience-appropriate shell, and permission outcome at applicable entry points.

Report scripted functional tests, visual inspection, and blind walkthroughs separately. A blind participant receives the task goal without a click script; label agent versus human evidence. Bind results to the tested revision/build and environment. Local tests or production HTTP checks do not prove an authenticated production browser journey. Recheck affected evidence after behavior/build changes; follow project review cadence without repeating a full suite or independent review after every fix.

## Workflow

1. Read repository instructions, Playwright config, package scripts, CI workflows, existing specs, fixtures, auth setup, and ignored artifact paths.
2. Classify the proof:
   - `UI/CSS`: layout, responsive behavior, screenshots, or visual comparison.
   - `E2E flow`: navigation, forms, modals, upload/download, auth, or observable behavior.
3. Choose the cheapest evidence that can catch the issue: static → typecheck/lint → unit/component (e.g. Vitest) → integration → targeted browser → broad suite.
4. Apply the developer's browser preference or the routing table above.
5. Before login, state-changing flows, artifact sharing, external services, or creating a new setup, read [references/playwright-test-safety.md](references/playwright-test-safety.md).
6. Run the smallest authorized proof. Expand only when the smaller proof passes and broader coverage is justified.
7. Report the browser surface, app instance/base URL, scope, auth method without credential values, whether data changed, artifacts produced, and files/tests changed.

## Authentication and local bootstrap

Prefer the repository's auth fixture, setup project, API login, isolated test account, or connected signed-in browser.

A local/dev bootstrap URL is allowed when it uses a local-only or disposable test credential and follows project conventions. Do not commit the credential or reproduce it in chat/reports. For shared, staging, or production credentials, use the project's reviewed authentication flow.

Do not point standalone Playwright at a person's default browser profile. Use the connected Chrome/native browser when the task depends on that existing session.

## Common mistakes

| Mistake | Correction |
|---|---|
| Selecting standalone Playwright for every browser task | Follow the developer preference; otherwise use connected Chrome/native browser for ad-hoc work |
| Treating a run request as approval for all side effects | Confirm environment and data-write scope separately |
| Creating a second Playwright layout | Reuse repository commands, fixtures, and directories |
| Running a full suite after every fix | Start targeted and expand only with a reason |
| Rerunning a flaky failure immediately | Read the existing error, trace, screenshot, console, and network evidence first |
