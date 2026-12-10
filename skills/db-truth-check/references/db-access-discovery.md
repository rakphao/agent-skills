# DB Access Discovery Notes

## Goal

Use this reference to locate the canonical source of truth for database credentials and connection details in any project before running read-only queries.
If no source is found or multiple sources conflict, stop and ask the user or developer to confirm the correct target.

## Where to Search First

Inspect these common files and locations first:

- `appsettings.json`, `appsettings.*.json`
- `.env`, `.env.*`
- `docker-compose.yml`, `docker-compose.yaml`, `compose.yml`, `compose.yaml`
- `Dockerfile`
- `.devcontainer/devcontainer.json`
- `application.properties`, `application.yml`
- `web.config`
- `config/*.json`, `config/*.yml`
- `scripts/*.sh`, `scripts/*.ps1`
- `README.md`
- Deployment scripts, infrastructure docs, and runbooks

## What to Look For

- Full connection strings
- Host, port, and database name
- Username/password keys (never print secret values)
- Environment variable names such as `DB_HOST`, `DB_PORT`, `DATABASE_URL`, `SQLCONNSTR_*`
- Docker service names acting as database hosts
- External secret file paths or secret manager references
- Placeholder values indicating the repo does not contain real credentials

## Common Patterns by Stack

### .NET

- `ConnectionStrings`
- `DefaultConnection`
- `connstr`
- `SqlConnection`

### Node / Full-Stack

- `DATABASE_URL`
- `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`

### Docker Compose

- `environment:`
- `env_file:`
- Service names such as `db`, `postgres`, `mysql`, `sqlserver`
- Volume and port mappings showing where the database listens

### Java / Spring

- `spring.datasource.url`
- `spring.datasource.username`
- `spring.datasource.password`

## Decision Rules

### When multiple sources exist

Evaluate in this order:

1. The source actually used by the target runtime environment.
2. The source referenced by deployment or run scripts.
3. The source explicitly documented in the README or runbook.
4. If still conflicting, ask the developer.

### When placeholders or templates appear

Examples:

- `Password=PROD_PASSWORD`
- `your_password_here`
- `${DB_PASSWORD}`

Do not guess. Trace where the real value is injected or ask the user immediately.

## Tool Choice

### SQL Server

Preferred order:

1. `sqlcmd` if already installed.
2. `Invoke-Sqlcmd` from the PowerShell `SqlServer` module.
3. If the module is missing, ask the user for permission before running `Install-Module SqlServer -Scope CurrentUser`.

### Other Databases

Use native read-only CLI or client tooling matching the database engine. The goal is proving real schema and data, not forcing a single client.

## Safe Query Checklist

Start with:

- Schema inspection
- Metadata views
- `SELECT TOP` / `LIMIT`
- `COUNT(*)`
- Narrow sampling with explicit filters

Avoid:

- Any data-mutating or DDL statements
- Dumping entire tables unnecessarily
- Heavy unfiltered queries without row limits

## Reporting Template

Structure findings around these six items:

1. Which database was checked
2. Which file or system supplied the connection/credential config
3. Which tool was used
4. What type of query was executed
5. What was proven true from the database
6. What remains unknown and requires asking the developer or running a follow-up query
