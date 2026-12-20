---
name: powershell-compatible
description: >
  Use when the agent tool shell is Windows PowerShell (pwsh): paths, env,
  quoting, redirection, build/test/run, inline scripts, native args, multi-layer
  commands (pwsh wrapping ssh/bash/wsl/docker), or parser/exit-code/bash-dialect
  errors on Windows. Do not use when the active shell is bash, zsh, or sh
  (macOS, Linux, WSL, Git Bash).
metadata:
  short-description: "Windows pwsh only: dialect, layers, safe delete; OS-gated"
---

# PowerShell Compatible

## Overview

**Active tool shell = Windows pwsh → write PowerShell, not bash.** Failures are usually quoting, wrong layer (outer pwsh vs inner bash), paths, or exit-code checks — not “PowerShell is broken.”

Prefer **dedicated file/search tools** when the agent has them; this skill is **shell only**.
Install location is irrelevant: **if the active shell is not Windows pwsh, do not apply.**

## Shell gate

| Observable | Apply? |
|------------|--------|
| Windows + tool shell `pwsh` / PowerShell | **Yes** |
| bash / zsh / sh (macOS, Linux, WSL, Git Bash, MSYS) | **No** |
| Remote Unix command body | **No** (payload stays Unix) |
| Local Windows wrapper around remote work | **Yes** (wrapper only) |

## Two layers

```
[pwsh] parses quotes/env/paths first
   → child (ssh, wsl, docker, bash.exe, …)
      → inner/remote shell language
```

- **Outer:** PowerShell — local paths, `$env:`, how you invoke the child, local exit code.
- **Inner/remote:** keep bash/sh; **do not** rewrite payload as cmdlets.
- Default outer strings: **single-quoted** or `@' '@` so pwsh does not expand `$vars` meant for remote.
- Outer `"` only when you **intend** local expansion before send.

```powershell
ssh user@host 'cd /var/www && echo "$USER"'
ssh user@host @'
echo "hello $USER"
'@
$remotePath = '/var/www'
ssh user@host "ls -la $remotePath"   # expands on Windows
```

Common multi-layer: `ssh …`, `wsl -e bash -lc '…'`, `docker exec … sh -c '…'`.

## Local rules (pwsh)

1. Quote Windows paths. Use `-LiteralPath` only when this host's cmdlet actually has it (`(Get-Command X).Parameters.ContainsKey('LiteralPath')`). `New-Item` uses `-Path`/`-Name` only — no `-LiteralPath`. After `A parameter cannot be found that matches parameter name '…'`, inspect `.Parameters.Keys` and retry with a listed name; do not guess.
2. Env: `$env:NAME = 'value'`.
3. **Native** exe → `$LASTEXITCODE`. Cmdlets → exceptions / `$?` (do not use `$?` alone after native exe).
4. Prefer **separate lines** over long `&&` chains so the failing step is obvious.
5. Assign statement output such as `foreach (...) { ... }` to a variable before piping it; a bare `foreach` statement cannot be followed directly by `|`.
6. Quote native Git revision arguments containing PowerShell metacharacters such as `'@{upstream}'`, or use an explicit ref such as `origin/main`.
7. No local bash-only forms: `export`, `VAR=v cmd`, `rm -rf`, unquoted spaced paths, `cmd /c` unless `.bat` requires it.
8. Call `python` / `dotnet` / `git` directly. Never name a local array **`$args`** (automatic variable) — use `$nativeArgs`. For multi-line or quote-heavy Python/Node snippets, write a script file in a gitignored workspace scratch folder (`.local/` or harness scratch) and run `python '<path>'` (or pipe a single-quoted here-string `@' ... '@ | python -`); never stuff multi-line code into `python -c "..."` inside PowerShell quotes.
9. No `git reset --hard` / discard unless the user asked.
10. Windows OpenSSH `ssh-keygen -N '""'` sets the passphrase to the two-character string `""`, not empty. For no passphrase use `-N ([string]::Empty)`. After generate, load the key with an empty/no password before treating it as unencrypted; `ssh-keygen` exit 0 is not proof.
11. When launching background or dev-server child processes (`ng serve`, `dotnet run`, Playwright runners) via `Start-Process` or `ProcessStartInfo` on Windows, always pass `-NoNewWindow` (`CreateNoWindow = $true`) and redirect stdout/stderr (`-RedirectStandardOutput` / `-RedirectStandardError`) to log files. Never let child servers spawn foreground terminal windows (`DefTerm`) or inherit/corrupt an interactive agent's ConPTY console.

Quick map (local only): `export A=1` → `$env:A='1'`; `rm -rf x` → `Remove-Item -LiteralPath 'x' -Recurse` **only after destructive checks below**; `$(pwd)` → `(Get-Location).Path`.
Full table: [references/bash-map.md](references/bash-map.md).

### Destructive delete / move

Before `Remove-Item` / `Move-Item`:

1. Resolve to a full path (`Get-Item -LiteralPath` / explicit absolute). Store in a variable — no string-built targets.
2. Let **protected root** = the workspace/repo root in use (also treat drive root and user profile root as protected unless the user explicitly asked). Target must **not** be equal to protected root, and must **not** be an **ancestor** of it (e.g. workspace `C:\work\project` → forbid delete/move of `C:\work`, `C:\`, etc.). Allow only targets that are the protected root’s **proper descendants** (or other paths the user named that are outside the tree but still not those global roots).
3. **Do not** decide safety with simple string prefix (`$target.StartsWith($root)`): `C:\proj` matches `C:\proj-evil`. Normalize separators/trailing slashes, then compare path **segments** (equal / ancestor / proper child).
4. **Reparse points:** `Resolve-Path` alone is **not** proof the tree stays inside the boundary. For the target and before recursive delete, check `LinkType`, `Attributes` (ReparsePoint), and `Target` (junction/symlink). If any reparse point appears in a recursive tree, **do not traverse/delete through it** until the final destination is confirmed inside the allowed boundary (or skip/exclude that branch and ask the user).
5. Tool-created Git trees may contain hidden/read-only files. After all boundary and reparse checks pass, confirm that `Remove-Item` exposes `Force` before using `-Force -ErrorAction Stop`.
6. Stay in PowerShell for the delete/move; confirm with the user when scope is large or ambiguous.

### `exit` / `throw` / `return` / errors

| Form | Use |
|------|-----|
| `$LASTEXITCODE` / write output | Report native failure to the agent loop |
| `throw` | **Terminating** error — stops the current scope unless caught with `try`/`catch`. Good for “this step failed” in agent snippets without `exit`ing the host process |
| `Write-Error` | **Non-terminating** by default (continues unless `$ErrorActionPreference = 'Stop'`) |
| `return` | Leave a function/script with a value; not a substitute for native exit codes |
| `exit <code>` | **Process/script boundary only** (standalone `.ps1` meant to end the process). Avoid in snippets the agent runs inside a long-lived host — may kill more than the one command |

```powershell
$output = npm test 2>&1
$code = $LASTEXITCODE
$output
if ($code -ne 0) {
  throw "npm test failed with exit code $code"
}
```

```powershell
$nativeArgs = @('status', '--short')
& 'C:\Program Files\Git\bin\git.exe' @nativeArgs
```

## Red flags — STOP

- bash/POSIX as **local** tool text on Windows (`export`, `rm -rf`, bare `$(pwd)`)
- Applying this skill on bash/zsh/sh
- Rewriting **inner/remote** bash into cmdlets
- Outer `"` on ssh/wsl/docker when remote `$vars` must survive
- `$args` as a local array; `$?` after native exe; `exit` in a casual agent snippet
- Multi-line `python -c "..."` / `node -e "..."` inside PowerShell quotes (write a `.py`/`.mjs` file in `.local/` or scratch, or pipe `@' ... '@ | python -`)
- Delete/move via string concat, string-prefix “inside root”, or target that is an **ancestor** of the workspace
- Recursive delete through unexamined junction/symlink/reparse points
- Skill installed on Mac/WSL ≠ use PowerShell dialect
- Assuming `-LiteralPath` exists on every path cmdlet (`New-Item` does not)
- Retrying a missing-parameter error by guessing another switch
- `ssh-keygen -N '""'` on Windows expecting an empty passphrase
- `Start-Process` without `-NoNewWindow` or background child servers sharing an interactive agent's ConPTY without redirecting stdout/stderr

## Verify before send

Wrong shell? · wrong layer? · quoted path? · `-LiteralPath` only if the cmdlet has it? · outer quotes expand inner payload? · multi-line inline script → file or `@' '@`? · destructive: resolved, not root/ancestor, reparse checked? · native → `$LASTEXITCODE`? · `throw` not `exit` in host snippets?
