# Laravel below a URL prefix

Read this reference when the public application URL contains a path prefix, for example `https://example.com/myapp/`.

## Establish one canonical base

Resolve the external base URL and prefix from the live web-server mapping and the user's intended URL. Align all URL producers with it:

- Laravel `APP_URL` includes the prefix.
- `ASSET_URL` includes the same prefix when the Vite integration uses it.
- OAuth callback/redirect URIs include the prefix and exactly match the provider registration.
- Apache `Alias`/rewrite or Nginx `location`/`try_files` maps the prefix to the application's `public/` directory and routes non-files to `public/index.php`.
- Trusted proxy handling preserves the externally visible HTTPS scheme when TLS terminates upstream.

Inspect the actual stack before choosing a web-server fix. A Laravel route returning 404, a static asset returning 404, and an OAuth callback returning 404 have different owners.

## Build-time URLs

Laravel route generators, Wayfinder, Ziggy, Vite, or application constants may embed URLs during the frontend build. Search the generated manifest and a representative JavaScript bundle for the prefix after building.

For a Vite build that consumes Laravel environment values, set both values for the build process:

```powershell
$env:APP_URL = 'https://example.com/myapp'
$env:ASSET_URL = 'https://example.com/myapp'
npm run build
```

Use the active shell's syntax. Do not persist these example values or assume PowerShell on the server.

## Activation and proof

When a directory-level atomic switch is unavailable:

1. upload hashed assets before the manifest;
2. upload `manifest.json` last;
3. rebuild Laravel caches after final URL/environment changes;
4. verify the landing page, one server-generated action URL, one client-generated action URL, an asset URL, and OAuth redirect/callback paths under the prefix;
5. fail the smoke test on HTTP errors, browser console errors, and same-origin requests that escape the prefix.

Treat a direct root deployment test as irrelevant evidence for a prefixed deployment.
