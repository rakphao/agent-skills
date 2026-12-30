"""Read visible replies for one verified local Orca Antigravity terminal."""
import json
import os
from pathlib import Path
import sqlite3
import sys
from contextlib import closing
from uuid import UUID


def require(condition):
    if not condition:
        raise ValueError("unverified identity or unsupported conversation format")


def database(path):
    db = sqlite3.connect(path.resolve(strict=True).as_uri() + "?mode=ro", uri=True)
    db.execute("PRAGMA query_only=ON")
    db.execute("BEGIN")
    return closing(db)


def one(db, query, key):
    rows = db.execute(query, (key,)).fetchmany(2)
    require(len(rows) == 1)
    return rows[0]


def field(data, wanted):
    """Select one length-delimited protobuf field, skipping all other values."""
    pos = 0
    result = None

    def number():
        nonlocal pos
        value = 0
        for shift in range(0, 70, 7):
            require(pos < len(data))
            byte = data[pos]
            pos += 1
            value |= (byte & 127) << shift
            if byte < 128:
                return value
        raise ValueError("invalid varint")

    while pos < len(data):
        tag = number()
        key, wire = divmod(tag, 8)
        require(key and wire in (0, 1, 2, 5))
        if key == wanted:
            require(wire == 2 and result is None)
        if wire == 0:
            number()
            continue
        size = number() if wire == 2 else (8 if wire == 1 else 4)
        require(size <= len(data) - pos)
        if key == wanted:
            result = data[pos:pos + size]
        pos += size
    return result


def replies(root, entry, limit=20):
    root = Path(root).resolve(strict=True)
    require(root.is_dir() and 1 <= limit <= 100)
    require(entry["hostId"] == "local" and entry["agent"] == "antigravity"
            and entry["kind"] == "terminal")
    worktree = entry["worktreeId"].partition("::")[2]
    require(Path(worktree).is_absolute() and Path(worktree).resolve(strict=True) == root)
    session = str(UUID(entry["orcaSessionId"]))
    hooks = Path(os.environ["ORCA_USER_DATA_PATH"]) / "agent-hooks"
    with database(hooks / "agent-identities.db") as db:
        host, distro, agent, cid = one(db, """
            SELECT execution_host, wsl_distro, agent, provider_session_id
            FROM provider_links WHERE orca_session_id=?""", session)
        require(host == "local" and not distro and agent == "antigravity")
        require(str(UUID(cid)) == cid)
    home = Path.home() / ".gemini" / "antigravity-cli"
    with database(home / "conversation_summaries.db") as db:
        uris, count = one(db, """
            SELECT workspace_uris, step_count FROM conversation_summaries
            WHERE conversation_id=?""", cid)
        require(json.loads(uris) == [root.as_uri()])
    path = home / "conversations" / (cid + ".db")
    require(path.resolve(strict=True).parent == (home / "conversations").resolve())
    found = []
    with database(path) as db:
        require(db.execute("SELECT cascade_id FROM trajectory_meta").fetchmany(2) == [(cid,)])
        require(db.execute("SELECT count(*), max(idx) FROM steps").fetchone() == (count, count - 1))
        for fmt, blob in db.execute(
                "SELECT step_format, step_payload FROM steps WHERE step_type=15 ORDER BY idx DESC"):
            require(fmt == 0)
            message = field(blob, 20)
            require(message is not None)
            text = field(message, 8)
            require(text == field(message, 1))
            if text:
                found.append(text.decode("utf-8"))
                if len(found) == limit:
                    break
    require(found and (not entry.get("lastAssistantMessage") or
                       found[0] == entry["lastAssistantMessage"]))
    return found[::-1]


if __name__ == "__main__":
    try:
        item = json.loads(sys.stdin.buffer.read().decode("utf-8-sig"))
        print(json.dumps({"assistant_replies": len(replies(sys.argv[1], item))}))
    except (KeyError, ValueError, TypeError, IndexError, OSError, sqlite3.Error):
        sys.exit("No verified local assistant history")
