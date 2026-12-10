---
name: open-in-editor
description: >
  Use when the user asks to open an existing file, folder, project, or workspace
  in VS Code, VS Code Insiders, VSCodium, or Cursor — including "open in
  editor", "open in VS Code", "code .", "codium .", "cursor .", or
  "เปิดโปรเจกต์ใน VS Code"; not for Explorer/Finder or agent-only file access.
---

# Open in Editor

Open one existing local file as a file, or one existing directory as a workspace, in the exact editor the user requested. Do not silently substitute another product. A successful launcher command proves only that the request was sent; visual confirmation is unnecessary.

For Finder/Explorer, use **open-folder**. If the requested editor is unavailable, report that instead of opening a different editor.

## Workflow

1. Resolve the path from the workspace/repository the user meant and require it to exist.
2. Classify it from the filesystem as a regular file or directory; do not infer from its extension.
3. Select the exact product:

   | Requested product | CLI |
   |---|---|
   | VS Code stable | `code` |
   | VS Code Insiders | `code-insiders` |
   | VSCodium | `codium` |
   | Cursor | `cursor` |

4. For a generic editor request, use a verified user/project preference. If none exists, use the sole available supported CLI or ask when several are available.
5. Detect local desktop, WSL, or an established remote-editor context before choosing path syntax.
6. Run the command with the absolute path as one argument. Report editor, path, file/workspace classification, and that GUI visibility was not checked.

Use `-n` for a new VS Code window or `-r` to reuse the active window only when requested.

## Command patterns

### PowerShell

```powershell
$item = Get-Item -LiteralPath $path -Force -ErrorAction Stop
$command = Get-Command -Name $cli -CommandType Application -ErrorAction Stop |
  Select-Object -First 1
& $command.Source $item.FullName
if ($LASTEXITCODE -ne 0) {
  throw "$cli failed with exit code $LASTEXITCODE"
}
```

### macOS/Linux

```bash
test -e "$path" || { echo "Path not found: $path" >&2; exit 1; }
cli_path=$(command -v "$cli") || {
  echo "Requested editor CLI not found: $cli" >&2
  exit 1
}
"$cli_path" "$path"
```

On macOS, `open -a "<exact requested app>" "$path"` is an acceptable fallback only for that product.

## WSL and remote editors

- From WSL targeting a WSL or `/mnt/...` path in VS Code, use the configured WSL `code` workflow; do not replace it with raw `code.exe` or convert the path silently.
- From Windows targeting WSL, use an established `code --remote wsl+<distro>` workflow. Use `--folder-uri` or `--file-uri` when classification would otherwise be ambiguous.
- For SSH, use an already configured remote authority or an established remote-editor terminal. Do not invent remote context or turn a remote path into a local path.
