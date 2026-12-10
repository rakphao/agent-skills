# Playwright Test Safety

Read this reference before login, state-changing flows, artifact sharing, external services, or creating a Playwright setup.

## Discovery

Inspect repository instructions, package scripts, `playwright.config.*`, existing specs/fixtures/helpers, CI workflows, ignored artifact paths, documented environments, auth setup, and seeded test data. Follow project conventions; do not create a second Playwright workspace merely because no obvious script was found.

## Environment and data gate

Before a flow creates, updates, or deletes data, establish:

1. Exact app URL and backend/environment.
2. Whether mock, fixture, seed, or isolated test data can provide the proof.
3. Whether writes to that target are authorized.
4. How test-created records are identified.
5. How cleanup is limited to records created by the same run.
6. Whether parallel tests can interfere with the same account or records.

Treat production and unknown targets as read-only. Stop and ask when a state-changing target or effect is unclear.

## Authentication state

Prefer the repository's established auth fixture, setup project, API login, isolated test account, or connected signed-in browser.

Playwright `storageState` may contain usable cookies or headers:

- keep it in the repository's ignored auth/artifact location;
- do not commit it or reproduce its contents in chat/logs;
- regenerate or remove expired state according to project policy;
- avoid sharing one state-writing account across parallel tests.

Do not point standalone Playwright at a person's default browser profile. Use a connected Chrome/native browser when an existing personal session is intentionally required.

## Bootstrap URLs

Local/dev bootstrap URLs are allowed when the credential is local-only or disposable test data and the project supports the flow. Keep the value out of committed files and reports.

Shared, staging, or production bootstrap credentials must follow the project's reviewed policy. Never invent a login bypass or copy one application's auth design into this reusable skill.

## Artifact handling

Screenshots, videos, traces, DOM snapshots, console output, and network logs may contain application data or credentials.

- Local artifacts may remain in existing ignored directories.
- Capture only what the proof needs.
- Before commit, upload, or external sharing, inspect and redact sensitive URLs, headers, bodies, tokens, and visible records.
- Report artifact paths without reproducing sensitive contents.

## New setup

If no setup exists:

- confirm Playwright is the intended tool before adding dependencies or downloading browsers;
- follow the repository's package manager, directory layout, module system, and OS/shell rules;
- propose the smallest config, representative spec, and ignored auth/artifact paths;
- avoid global installs and machine-specific absolute paths.

Run one targeted proof before expanding scope. Report the selected browser surface, tested instance, auth strategy without values, whether writes occurred, scope, artifacts, and files changed.
