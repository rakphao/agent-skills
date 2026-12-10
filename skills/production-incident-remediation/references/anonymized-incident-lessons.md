# Anonymized production incident lessons

## Scenario

A compromised WordPress installation contained a webshell, injected verification metadata, and an administrative backdoor. During remediation, an uncoordinated database credential rotation temporarily broke the application's database connection. Repeated SSH authentication attempts also triggered automated blocking, so recovery required an out-of-band management channel.

All organization, domain, account, address, host, credential, and exact event-date details have been removed.

## Reusable lessons

### Availability is a remediation gate

Check application health after every change to configuration, database state, managed code, or network controls. If the expected response fails, stop and restore the previous working state before continuing.

### Credential rotation must be atomic

Changing the database and application configuration as unrelated steps can leave production unable to connect. Test both the database client and the application's actual connection path before closing the step, and keep the last known working pair available for rollback.

### Replace compromised managed code

When framework, CMS, theme, plugin, or vendor code is compromised, preserve only the evidence needed for investigation and replace the managed tree from trusted upstream. Avoid spending remediation time hand-editing files that will be replaced.

### Authentication retries can remove access

Repeated failed SSH attempts may trigger fail2ban or another control even when the original credentials are valid. Stop after a small number of failures, diagnose the access path, and use a known out-of-band channel if necessary.

### Small steps localize failure

A large script that scans, cleans, rotates credentials, and hardens the host can leave an unclear partial state. Use small reversible steps with an exit-status and service-health checkpoint after each.

### Scope remains explicit

A request to investigate or secure one part of a system does not authorize unrelated authentication, firewall, database, or infrastructure changes. Ask before expanding scope when the expansion is not necessary to restore service or contain the active compromise.
