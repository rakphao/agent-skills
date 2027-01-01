# agent-skills

A curated collection of reusable Agent Skills (`SKILL.md`) for software engineering, database verification, UI/UX standards, testing, SDLC orchestration, deployment, and documentation workflows.

## Installation

Install individual skills or the full collection using your agent's skill loader or by referencing `skills/<skill-name>` from this repository:

```bash
# Example using skills CLI
npx skills add rakphao/agent-skills
```

## Included Skills (20)

| Skill | Language | Summary |
|---|---|---|
| `action-log-design` | EN | Design and review audit trails and operational action logs by purpose, sensitivity, retention, and growth |
| `db-lookup-table-contracts` | EN | Audit database lookup/reference tables that drive application behavior |
| `db-truth-check` | EN | Verify real database schema, relationships, and live rows before coding or answering |
| `deploy-laravel-server` | EN | Safely deploy and verify Laravel apps on self-managed Linux servers (including subfolder installs) |
| `html-presentation` | EN | Create offline-capable interactive HTML slide decks with keyboard controls and PDF export |
| `moving-work` | EN | Create a clean resumable repository handoff when moving between sessions or machines |
| `open-folder` | EN | Open or reveal local folders/files in OS file managers (Explorer, Finder, Files) |
| `open-in-editor` | EN | Open existing files, folders, or workspaces in VS Code, VSCodium, or Cursor |
| `operate-agentic-sdlc` | EN | Operate resumable multi-agent SDLC runs with deterministic-first routing, checkpoints, and verified closeout |
| `playwright-ui-e2e` | EN | Author, debug, and run repository-owned Playwright E2E and visual-regression tests |
| `powershell-compatible` | EN | Prevent Windows PowerShell (`pwsh`) quoting, path, redirection, and exit-code pitfalls |
| `production-incident-remediation` | EN | Safely investigate and remediate live production security incidents with reversible steps |
| `reconcile-doc` | EN | Reconcile stale project documentation against current code, schema, config, and decisions |
| `reconcile-doc-and-ship-work` | EN | Reconcile project docs and ship once. Use `all sessions` for an Orca workspace handoff or `all sessions status only` for a read-only progress report |
| `reconcile-doc-and-ship-work-all-sessions` | EN | Shortcut for Orca workspace mode. Requires `reconcile-doc-and-ship-work`. Supports `status only` and `handoff only` |
| `risk-based-testing` | EN | Select verification depth (strict RED-GREEN, tracer bullets, or direct checks) by failure risk |
| `route-sdlc-reviews` | EN | Route proportionate independent SDLC reviews by artifact, risk, and capability |
| `ship-work` | EN | Safely verify, reconcile docs if needed, commit, and push completed work |
| `ui-ux-best-practice` | EN | Owner acceptance standard for web UIs, CRUD/admin, portals, and displays (paired with `gridgeist`, visual inspection, and cross-role user-flow gates) |
| `worktree-closeout` | EN | Safely reconcile and close Git (and optional Orca) worktrees |

## Orca workspace reconciliation

Install `reconcile-doc-and-ship-work`, `reconcile-doc` and `ship-work` together for shipping. The `reconcile-doc-and-ship-work-all-sessions` shortcut uses the same workflow. Workspace mode requires Orca CLI and its matching `orca-cli` guide. Use `status only` for a read-only progress report.

When Orca reports `agent_no_transcript` for a local Antigravity terminal, the [optional Python helper](skills/reconcile-doc-and-ship-work/scripts/agy_replies.py) checks the provider link, exact workspace and local conversation metadata before reading visible assistant replies. It uses Python 3 and SQLite in read-only mode. The command line reports counts only. These replies cannot establish user approval or complete conversation history. Report missing coverage if the local format or identity checks fail.

## Optional External Companions

Other workflows can use these external companions when available.

- `handoff` and `code-review` (for example from `mattpocock/skills`) for `moving-work` and `route-sdlc-reviews`
- `gridgeist` as the primary visual-direction companion automatically paired with `ui-ux-best-practice` (with `frontend-design` as fallback when `gridgeist` is unavailable)
- Orca CLI for the optional Orca section in `worktree-closeout`

## UI Quality Workflow

For application UI work, `gridgeist` owns visual direction and `ui-ux-best-practice` owns interaction acceptance, entry-point coverage, audience-appropriate surfaces, and brand completeness. `risk-based-testing` selects verification depth; `playwright-ui-e2e` executes repository-owned browser checks when needed. Follow runtime authorization and project review cadence.

Distinguish functional tests, inspected rendered output, and blind walkthroughs. Report changed, tested, deployed, and runtime-verified status against the actual revision and environment. Visual changes require rendered inspection; narrow changes do not imply a full E2E suite. Third-party companions remain externally owned and are not copied or modified here.

## License

MIT License. See [LICENSE](LICENSE).
