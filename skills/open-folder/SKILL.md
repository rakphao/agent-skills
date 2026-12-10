---
name: open-folder
description: >
  Use when the user asks to open or browse a local directory in Explorer,
  Finder, Files, or another OS file manager, or to reveal/select a local file
  there — e.g. "open folder", "show in Finder", "reveal in Explorer", "open
  containing folder", "เปิดโฟลเดอร์", or "เปิดตำแหน่งไฟล์". Not for an
  editor/IDE or opening a file in its default app.
---

# Open Folder

Open or reveal one existing local path in the desktop file manager. The launcher command proves only that the request was sent; it does not prove the GUI became visible. Do not add computer-use or screenshot verification.

For VS Code, Cursor, VSCodium, or another supported editor, use **open-in-editor**. Use filesystem tools when the user only wants the agent to list or read files. Do not pass URLs or remote forms such as `user@host:/var/log` to a local file manager.

## Workflow

1. Resolve `~` and relative input without `eval`; use the absolute existing path in the workspace/repo the user meant.
2. Determine file versus directory. Linux opens a file's parent; macOS and Windows/WSL can select the file.
3. Detect native Windows, WSL, macOS, then Linux, in that order.
4. Require the launcher and pass the path as one literal argument.
5. Report that the open/reveal request was sent. Report an immediate command error honestly; never claim visual confirmation.

## Commands

| Environment | Directory | File |
|---|---|---|
| Windows PowerShell | `& explorer.exe $path` | `& explorer.exe "/select,$path"` |
| WSL | `explorer.exe "$win_path"` | `explorer.exe "/select,$win_path"` |
| macOS | `open "$path"` | `open -R "$path"` |
| Linux desktop | `xdg-open "$path"` | `xdg-open "$(dirname -- "$path")"` |

- **Windows:** resolve with `Get-Item -LiteralPath`. `explorer.exe` may reuse an existing process; its process status is not GUI proof.
- **WSL:** require `wslpath` and `explorer.exe`; set `win_path="$(wslpath -w "$path")"`. Do not hand-convert `/mnt/<drive>`.
- **macOS:** `open -R` selects a file in Finder.
- **Linux:** require a usable desktop session and do not run `xdg-open` as root. In headless/container-only contexts, stop without launching.

## Report

Use the user's language, for example: `Requested <file manager> to open/reveal <absolute path>; GUI window visibility was not verified.`
