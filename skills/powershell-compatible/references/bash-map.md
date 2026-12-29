# Bash → PowerShell (local tool shell only)

Do **not** apply this table to remote/inner bash payloads (ssh/wsl/docker).

**Destructive rows** (`rm -rf`, recursive `cp`/`mv` into sensitive trees): map the cmdlet, then run the **destructive boundary checks** in `SKILL.md` before executing (not root/ancestor of workspace; no prefix-only checks; reparse/junction inspected).

| Bash / habit | PowerShell (local) |
|--------------|--------------------|
| `export A=1` / `VAR=v cmd` | `$env:A = '1'` then run cmd |
| `$(pwd)` | `(Get-Location).Path` |
| `rm -rf x` | `Remove-Item -LiteralPath 'x' -Recurse` (after SKILL.md destructive checks) |
| `cp -r` / `mv` | `Copy-Item` / `Move-Item` `-LiteralPath` (same checks if destructive) |
| shell `grep` / `find` | Dedicated search/file tools first; in shell: `Select-String` / `Get-ChildItem -Recurse` (use `rg` only after `Get-Command rg -ErrorAction SilentlyContinue`) |
| multi-line `python -c "..."` | Write `.py` in `.local/` or scratch and run `python '<path>'` (or `@' ... '@ \| python -`) |
| `2>&1 \| tee` | `$o = cmd 2>&1; $o` |
| `source file` | `. .\file.ps1` |
| unquoted path with spaces | `'D:\path with spaces'` |
| `mkdir -p x` | `New-Item -ItemType Directory -Force -Path 'x'` |
| `cmd /c` wrap | Call native tool directly unless `.bat` requires cmd |
