---
name: deploy-laravel-server
description: Deploy or update Laravel applications on self-managed Linux servers over SSH/SFTP, including Apache or Nginx subfolder installations. Use for production releases, deployment fixes, rollback, or live verification; use Laravel Cloud's own tooling instead for Laravel Cloud.
---

# Deploy Laravel Server

Ship the smallest release that satisfies the request, then prove the live behavior. Treat tested, built, deployed, and verified as separate states.

## Release contract

Before changing the server, establish these facts from the current repository and read-only server inspection:

- exact Git commit or explicitly identified dirty-tree diff that owns the behavior;
- public URL, deployment root, `public/` mapping, service user/group, PHP binary/version, web server, and process manager;
- project-provided credential source and effective host-key verification method, without printing secrets;
- files and generated artifacts in scope, persistent paths that must survive, and the rollback target;
- commands already defined by the repository for install, build, test, cache, workers, and migrations.

Production mutation requires current user authorization. A deploy request does not imply database migration, destructive cleanup, DNS changes, credential rotation, push, or unrelated server repair.

Use the SSH transport required by the active OS and project. Load known host keys, reject unknown hosts, enforce explicit timeouts, and keep password/sudo input out of commands and output. Transfer large artifacts server-to-server rather than through the agent machine.

If the app is served below a URL prefix such as `/myapp`, read [references/subfolder-deployment.md](references/subfolder-deployment.md) before building or uploading.

## Tight deployment loop

1. **Preflight.** Inspect `AGENTS.md`, dependency manifests, Laravel/Vite config, `.env.example`, deployment documentation, current Git state, and the relevant live paths. Confirm free space and permissions when the release could materially change them. Stop when the target, artifact identity, or rollback path cannot be proven.
2. **Focused verification.** Exercise the behavior-bearing seam locally. For authentication, routing, quota, schema, or authorization changes, run the focused feature tests before deployment. Build once the source is stable; avoid repeatedly rebuilding unchanged artifacts.
3. **Build from source.** Use repository scripts and production URL inputs. Generated assets belong to the build pipeline: change their source and rebuild; never repair versioned files under `public/build` by hand.
4. **Stage.** Transfer only the intended release files to a server-side temporary or release directory. Verify checksums for behavior-bearing PHP/config files and the build manifest before activation. Keep secrets, `.env`, user uploads, logs, sessions, and runtime state outside the transferred artifact.
5. **Activate.** Prefer the repository's atomic release/symlink mechanism. Otherwise install staged files with the established application owner, group, and mode; create only required directories. Apply narrowly scoped `.env` changes atomically while preserving ownership and mode, and never print the file.
6. **Laravel runtime.** Run Composer, Artisan, queue, and scheduler operations as the application service user unless the project proves another owner. Rebuild Laravel config/route/view caches after final environment and source changes. Run migrations only when explicitly authorized, after verifying the exact migration set and rollback implications. Restart long-lived workers only when their loaded code or configuration changed.
7. **Live proof.** Check the public page and critical action on the deployed URL, including status, redirects, asset requests, browser console, and failed network requests. Verify effective non-secret Laravel config and checksums against the intended artifact. OAuth redirect reaching the provider proves only the outbound flow; prove callback/domain behavior with focused automated tests or a real authorized account before claiming end-to-end login.
8. **Close or roll back.** If activation fails, make one evidence-driven correction when the cause is clear; otherwise restore the proven previous release and caches. Remove deployment temporary files after success or rollback. Report exact commits/files, test counts, build result, live checks, config/hash evidence, and remaining unknowns.

## Non-obvious invariants

- `.env` and cached config are two layers: editing `.env` is incomplete until the running Laravel process loads the intended value.
- A successful HTTP 200 does not prove JavaScript actions, OAuth callbacks, or subfolder routes work.
- Source and generated output share one artifact identity. A manifest from one build with assets from another is not a valid release; upload the manifest last when an atomic directory switch is unavailable.
- Web-server ownership and deploy-login ownership may differ. Preserve the established application owner instead of inheriting the SSH user's ownership.
- Redirect/login tests must cover the callback authorization boundary, exact allowed domains, lookalike suffixes/subdomains, and downstream protected actions—not merely the provider redirect.
- Verification is proportional: one focused test gate, one production build, and one smallest useful live smoke suite are normally enough when unchanged checks remain valid.

## Evidence vocabulary

Use these labels literally in the handoff:

- **Changed:** source/config modified locally.
- **Tested:** checks passed outside production.
- **Built:** deployable assets were generated from the identified source and production URL inputs.
- **Deployed:** intended files/config were activated on the named target.
- **Verified live:** observable production behavior and artifact/config identity were checked.
- **Unverified:** a required behavior could not be exercised; state why without upgrading it to success.
