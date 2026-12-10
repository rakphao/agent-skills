---
name: db-truth-check
description: Verify real database schema, table/column names, relationships, and live rows before coding or answering (including Thai triggers such as "เช็ก DB จริง", "ตรวจฐานข้อมูลจริง", "พิสูจน์จาก DB"). Stop guessing and inspect the actual database read-only first by locating the project's canonical credentials or connection source (e.g., appsettings.json, .env, docker-compose, compose.yaml, secrets/config files, or deployment docs), and ask the user/dev to clarify the source of truth when ambiguous.
---

# DB Truth Check

## Overview

This skill prevents schema guessing and hallucinated database facts in any project, regardless of stack or database engine.
Whenever you are unsure what tables or columns actually exist, how relationships are wired, what real records look like, or which database a project's config points to, use this skill to prove the facts from the live database (read-only) before answering, designing, or writing code.

## When to Use

Trigger this skill immediately when any of the following apply:

- You are uncertain whether the real database matches the table/column/relationship names you remember.
- You need to verify real data before fixing a bug or building a data-driven feature.
- A route, UI, report, API, migration, integration, or scheduled job depends on DB schema or values that could easily be misread.
- Class, DAO, entity, or model names in code might diverge from actual database tables or columns.
- You need to trace where a value rendered in the UI or returned by an API comes from in the database.
- Multiple environments exist and you must verify which database the project actually targets.
- Logic relies on config/secrets and the canonical source of truth is unclear.

Skip this skill if:

- The question can be answered purely from source code without depending on live DB schema or rows.
- The project uses only mocks, in-memory data, or fixtures and the user does not need live DB verification.

## Core Principles

- Never guess schema or live data when it has not been proven from the database.
- Always locate the canonical source of truth for credentials and connection configuration in the project first.
- Use read-only queries by default (`SELECT`, schema inspection, counts, narrow sample rows).
- Any mutating statement (`UPDATE`, `DELETE`, `INSERT`, `ALTER`, `DROP`, `TRUNCATE`) requires explicit user authorization first.
- Once schema/migrations have been verified against the same live target in the current session, reuse those findings for follow-up schema questions unless a deployment, migration, target switch, or conflicting evidence occurs.
- If credentials/connection sources are missing or conflicting, stop and ask the user/dev to identify the canonical source instead of guessing.
- Every report must state which database was checked, which config/credential source was used, and which tool ran the query.

## Workflow

### Step 1: Locate the Canonical Connection and Credential Source

Start by inspecting common locations for credentials or connection configuration:

- `appsettings.json`, `appsettings.*.json`
- `.env`, `.env.local`, `.env.production`
- `docker-compose.yml`, `docker-compose.yaml`, `compose.yml`, `compose.yaml`
- `secrets.*`
- `.devcontainer/*`
- `application.properties`, `application.yml`
- `web.config`
- `settings.py`
- `config/*.json`
- Deployment docs, runbooks, READMEs, or scripts that inject environment variables

Always summarize before querying:

1. Which database you are about to query.
2. Which file or system supplies the credentials/connection source.
3. Whether the environment matches the user's task.
4. Whether any ambiguity remains that requires asking the user/dev first.

If tracing is unclear:

- Ask the user directly where the source of truth for DB credentials lives.
- Ask the developer to point out the correct config file, secret manager, or compose service.

### Step 2: Identify the Database Engine and Choose Native Tooling

Identify the engine before choosing a client:

- SQL Server
- PostgreSQL
- MySQL / MariaDB
- SQLite
- Other

Always prefer native read-only tooling that matches the engine. For SQL Server, follow the options below.

#### SQL Server: Option A (`sqlcmd`)

Use when `sqlcmd` is already installed:

```powershell
# Load the password from an environment variable rather than passing it in CLI arguments (never echo secrets)
$env:SQLCMDPASSWORD = "<loaded-from-secret-source>"
sqlcmd -S "server,1433" -d "database_name" -U "user" -Q "SELECT TOP 5 * FROM dbo.SomeTable"
```

#### SQL Server: Option B (PowerShell `SqlServer` module)

If `sqlcmd` is unavailable, use `Invoke-Sqlcmd`.

Check whether the module is installed:

```powershell
Get-Module -ListAvailable SqlServer
```

If missing, ask the user for permission before installing:

```powershell
Install-Module SqlServer -Scope CurrentUser
```

Example query:

```powershell
Import-Module SqlServer

# Read the connection string from an environment variable or authorized secret source (never print it)
$connectionString = $env:DB_CONNECTION

Invoke-Sqlcmd -ConnectionString $connectionString -Query @"
SELECT TOP 5 *
FROM dbo.SomeTable
ORDER BY 1 DESC
"@
```

### Step 3: Run Targeted Read-Only Verification

#### Check whether tables and columns exist (SQL Server example)

```powershell
Invoke-Sqlcmd -ConnectionString $connectionString -Query @"
SELECT TABLE_NAME, COLUMN_NAME, DATA_TYPE
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = 'SomeTable'
ORDER BY ORDINAL_POSITION
"@
```

#### Inspect foreign-key relationships

```powershell
Invoke-Sqlcmd -ConnectionString $connectionString -Query @"
SELECT fk.name AS foreign_key_name,
       tp.name AS parent_table,
       cp.name AS parent_column,
       tr.name AS referenced_table,
       cr.name AS referenced_column
FROM sys.foreign_keys fk
JOIN sys.foreign_key_columns fkc ON fk.object_id = fkc.constraint_object_id
JOIN sys.tables tp ON fkc.parent_object_id = tp.object_id
JOIN sys.columns cp ON fkc.parent_object_id = cp.object_id AND fkc.parent_column_id = cp.column_id
JOIN sys.tables tr ON fkc.referenced_object_id = tr.object_id
JOIN sys.columns cr ON fkc.referenced_object_id = cr.object_id AND fkc.referenced_column_id = cr.column_id
ORDER BY tp.name, fk.name
"@
```

#### Inspect narrow sample rows

```powershell
Invoke-Sqlcmd -ConnectionString $connectionString -Query @"
SELECT TOP 10 *
FROM dbo.SomeTable
ORDER BY 1
"@
```

#### Check row counts

```powershell
Invoke-Sqlcmd -ConnectionString $connectionString -Query @"
SELECT COUNT(*) AS RowCount
FROM dbo.SomeTable
"@
```

#### Trace where a specific application value comes from

Start with a narrow filter and widen only as needed:

```powershell
Invoke-Sqlcmd -ConnectionString $connectionString -Query @"
SELECT TOP 20 *
FROM dbo.SomeTable
WHERE SomeNameColumn LIKE N'%keyword%'
ORDER BY 1
"@
```

### Step 4: Stop and Ask When the Source Is Ambiguous

Ask the user or developer immediately when:

- Multiple connection strings exist and it is unclear which one is active.
- The app reads credentials from an external secret manager not present in the repo.
- Multiple `.env` or compose files exist with unclear precedence.
- Only placeholder passwords or template configs exist without real values.
- Both local and remote databases exist and the target environment is unspecified.

Example clarifying question:

> I found both `appsettings.json` and `docker-compose.yml` pointing to different databases. Before querying live data, please confirm which environment is the source of truth.

### Step 5: Report Findings with Provenance

Every report should state at minimum:

- Which database was checked.
- Which config file or system provided the connection details.
- Which tool ran the query.
- What type of read-only query was executed.
- What was proven directly from the database.
- What remains unproven and should not be assumed.

Example summary:

> Checked SQL Server read-only using the connection source from `appsettings.json` via `Invoke-Sqlcmd`. Confirmed that `SomeTable` has `StatusCode` and does not have `StatusLabel`, so status logic must reference `StatusCode` instead of assuming `StatusLabel`.

## Practical Scenarios

### Case 1: Suspected schema mismatch between code and database

- **User request:** "Why does the order page fail on save? It looks like `ORDER_STATUS` cannot be found."
- **Approach:** Locate the DB connection source, verify the table exists, check whether column `ORDER_STATUS` exists, and report the actual column names without guessing.
- **Expected conclusion:** "Verified against the live DB: `Orders` has no `ORDER_STATUS` column; it has `StatusCode`. The bug is a column-name mismatch in code."

### Case 2: Tracing an unexpected UI label back to its table

- **User request:** "Where does the label `Premium Set` on the product list come from?"
- **Approach:** Search the most likely tables first with a narrow filter, then inspect metadata and sample rows if needed.
- **Expected conclusion:** "Read-only search found `Premium Set` in `ProductLabels.LabelName`, not `Products.Name`, indicating it comes from the label mapping table."

### Case 3: Conflicting connection sources

- **User request:** "Check the real DB to see if this product exists."
- **Observed:** `appsettings.json`, `.env.production`, and `docker-compose.yml` each point to different hosts.
- **Approach:** Stop, report the conflict, and ask the user/dev to identify the canonical target before querying.

### Case 4: Pre-migration schema verification

- **User request:** "I want to add this migration, but I am not sure if the live table already matches the model."
- **Approach:** Inspect live metadata views, compare against the model/migration plan, state exact matches and gaps, and never assume the target environment equals local without proof.

### Case 5: Route or API depending on unverified flags

- **User request:** "Build a sitemap generator that includes only published blog posts."
- **Approach:** Do not assume a `Published` boolean column exists; inspect schema and sample rows first, then filter by the actual column and observed status values (for example `BLOG_STATUS` with values `A`/`I`).

## Safety Boundaries

- Run read-only queries only.
- Use `TOP`, `LIMIT`, `COUNT(*)`, and metadata/schema views rather than dumping full tables.
- Protect PII and sensitive business data; do not copy large record sets unnecessarily.
- Summarize structurally first and include only the minimum sample data needed.

## Reference

See [references/db-access-discovery.md](references/db-access-discovery.md) for connection discovery patterns, engine tooling order, and reporting templates.
