---
name: production-incident-remediation
description: Use when a user reports or asks to investigate or fix a confirmed or suspected live production security incident involving compromise, malware, a webshell, suspicious unauthorized access, active containment, an outage caused by remediation, or repeated SSH authentication failures that risk production lockout. Do not use for routine maintenance, upgrades, deployments, package or CLI updates, or ordinary SSH access merely because the target is a live or production server.
---

# Production incident remediation

Protect service availability while investigating, containing, or removing a
confirmed or suspected compromise.

Read [references/anonymized-incident-lessons.md](references/anonymized-incident-lessons.md) only when the rationale or a concrete failure pattern is useful.

## Confirm incident scope

Before selecting a mode, confirm that the request includes an active or
suspected production security incident, or an outage caused during its
remediation. Otherwise, stop applying this skill and use the appropriate
routine maintenance and transport workflows.

`Remediate` means incident containment, compromised-code replacement,
backdoor removal, or service restoration. It is not a label for generic
mutating work.

## Choose one mode

State the active mode before acting:

| Mode | Allowed | Forbidden |
|---|---|---|
| **Investigate** | Read logs, identify suspicious paths, preserve copies of evidence, report findings | Password rotation, config rewrites, broad cleanup scripts |
| **Remediate** | Contain access, replace compromised code, remove backdoors, restore service | Mixing long forensics and unrelated hardening into the same change |

Do not blur investigation and remediation into one large script.

## Keep production available

After every change to configuration, databases, application core, themes, virtual hosts, or firewalls:

1. Check the homepage and any user-identified critical route.
2. Confirm the expected HTTP status and basic application behavior.
3. If verification fails, stop and roll back that change.
4. Restore service before continuing remediation or hardening.

Prioritize:

1. Contain remote execution and active compromise.
2. Keep or restore the production service.
3. Rotate credentials and perform deeper hardening or forensics.

## Control credentials carefully

- Treat supplied SSH credentials as access for the requested work, not authorization to change authentication.
- Change SSH credentials only when the user explicitly requests it.
- Rotate application or database credentials only when necessary and when a tested rollback exists.
- For a database credential rotation:
  1. Identify every relevant database account and host binding.
  2. Change the database-side credential.
  3. Test the database CLI and the application's actual connection path.
  4. Update application configuration.
  5. Verify production behavior.
- If any step fails, restore the last known working database/configuration pair.
- Store changed secrets only in the approved local secret store; never commit or report their values.

## Replace compromised managed code

- Preserve evidence during investigation when it is useful.
- During remediation, replace compromised framework core, CMS core, vendor code, plugins, or themes from a trusted upstream artifact.
- Prefer a complete verified replacement over hand-editing malware out of managed code.
- After replacement, confirm known malicious paths no longer execute and critical routes still work.

## Limit SSH failures

- Treat two or three consecutive authentication failures as a stop condition.
- Check network reachability, host-key expectations, fail2ban, and out-of-band access before retrying.
- Do not run password-authentication retry loops against production.
- Identify provider console, control panel, or other out-of-band recovery access before a risky change.
- Use the project's approved SSH transport with strict host-key verification, explicit timeouts, and redacted output.

## Avoid triggering EDR auto-containment

- Check early whether an EDR or security agent (such as CrowdStrike `falcon-sensor`, SentinelOne, Microsoft Defender, or Wazuh) is active on the host.
- On hosts with active EDR, do not pipe multi-step forensic sweep scripts into `sudo -S bash -s` or combine credential/account-hunting signatures in one command (for example, `grep` patterns listing `useradd|usermod|passwd|chpasswd|visudo`, or bulk sweeps of `/etc/shadow`, `.bash_history`, `authorized_keys`, and `auth.log`).
- Keep investigation commands narrow, service-specific, and proportional to the reported vector (for example, inspect the affected database or application logs first) rather than running broad host-wide sweeps by default.
- Prefer low-noise equivalents over signature-heavy sweeps: use `last`/`lastb`, check `stat` mtimes on account and SSH key files instead of bulk-reading their contents, query `journalctl -u ssh` or search logs by the specific source IP, and rely on existing EDR/SOC telemetry for deep host-wide timelines when available.
- Coordinate with SOC/security operators before running deep host-wide forensic checks on EDR-monitored production servers.
- Remember that the operator's own workstation may also run an EDR agent: do not spawn ICMP host-discovery commands (`ping -n 1` / `ping -c 1` loops) or parallel multi-port TCP sweeps from AI-driven Python/shell scripts against internal server subnets, which can trigger C2/Host Discovery auto-containment on the workstation itself. Prefer inventory, DNS lookups, or single-target service checks (for example, one HTTP/HTTPS request) instead.
- If a host abruptly stops responding to both ping and SSH during investigation while nearby hosts remain reachable, stop reconnecting immediately and treat EDR network containment as a prime suspect before taking further action.

## Make small reversible changes

- Use one command or small script per remediation step.
- Check exit status and service health before proceeding.
- Avoid a single script that combines scanning, cleanup, credential changes, firewall changes, and deployment.
- When the user requests multiple tasks, complete and verify them sequentially.
- Assess the failure impact of each mutating step.
- Before a change that can materially affect availability, data, credentials,
  or operator access, identify a credible recovery path.
- Use the least-cost sufficient recovery available, such as reinstalling the
  last known working version, restoring saved configuration, using a package
  manager rollback, or restoring a snapshot. Do not require a new full-system
  backup for every command.
- If a high-impact or irreversible change has no credible recovery path, stop
  and obtain explicit user direction.

## Preserve scope

- Perform only the requested investigation or remediation.
- Do not silently expand a security task into unrelated credential, firewall, or infrastructure changes.
- Report findings separately from actions taken.
- Report every credential change without exposing the value.
- If service availability regresses, restore it first and then explain what happened.

## Pre-flight checklist

```text
[ ] Active mode is Investigate or Remediate
[ ] Critical health-check URLs or commands are known
[ ] High-impact changes have the least-cost sufficient recovery path
[ ] Out-of-band access is known for risky work
[ ] Active EDR/SOC containment risk checked before host-wide forensics
[ ] Credential changes are necessary and explicitly in scope
[ ] Each step is small and independently verifiable
```
