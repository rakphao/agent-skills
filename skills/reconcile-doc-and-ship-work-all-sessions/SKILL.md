---
name: reconcile-doc-and-ship-work-all-sessions
description: Use for $reconcile-doc-and-ship-work-all-sessions or an explicit request to consolidate all open sessions in one Orca workspace. Supports status only and handoff only. Requires reconcile-doc-and-ship-work with Orca workspace mode.
---

# All open sessions in one Orca workspace

Load the installed `reconcile-doc-and-ship-work` skill and follow its **Protect newer facts in every mode** and **Orca workspace mode** sections in the current session. Use the skill loader or read the sibling `../reconcile-doc-and-ship-work/SKILL.md`. If missing or too old to support these sections, report the dependency and stop. Never fall back to a single-session shipment.

Treat a direct user invocation of this alias as `$reconcile-doc-and-ship-work all sessions`. Preserve the user's target and restrictions. Run the shared workflow once, without sending commands to other sessions.

- `status only` or a progress inquiry means read-only inventory and a chat report. Do not edit, commit or push.
- `handoff only` saves just the shared checkpoint and stops before staging.
- For an explicit shipment, follow all shared verification, reconciliation and delivery gates. Naming, discussing, installing or editing this skill does not authorize shipment. Automatic selection alone grants no push authority.
