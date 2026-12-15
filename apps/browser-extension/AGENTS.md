# Browser extension agent guidance

Status: planned folder; no extension code has been implemented yet.

Planned stack: WXT + React + TypeScript (strict) + Vite, Zod for cross-context message validation, Manifest V3 baseline for Chromium.

Rules:

- Do not use Next.js as the extension runtime; extensions have their own entrypoints, service worker, content scripts, manifest and permissions.
- Least privilege: minimal permissions, specific host permissions, validated messages, adequate CSP, no embedded secrets, review remote content.
- The extension may reuse shareable TypeScript packages and the same client-safe WASM as Web, but must not import Next.js-runtime-only modules.
- Supported browsers/versions are `OPEN-021`; validate non-Chromium support separately.
