# Infrastructure agents

Status: planned domain group; no crate code exists yet. Crates are created only with a real consumer, test or domain boundary.

Rules: these crates are client-safe/shared infrastructure (API client, WebSocket, sync, offline, cache, config, flags, i18n, telemetry, crypto). Feature flags never authorize. Crypto means recognized primitives/libraries only. Telemetry is redacted and purpose-bound.
