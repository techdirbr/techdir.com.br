# API agent guidance

Status: planned folder; no Axum code has been implemented yet.

Planned stack: Rust (stable) + Tokio + Axum, Tower/tower-http, SQLx + SQLite (WAL), Serde, Utoipa OpenAPI, tracing, thiserror/anyhow. FTS5 is the initial text-search candidate (OPEN-006).

Rules:

- The backend is the authority for authentication, authorization, private data and official operations; clients never substitute it.
- Modular monolith: thin HTTP handlers; domain/application/infrastructure separation; cross-module access through application interfaces, not foreign tables.
- SQLite lives on a local persistent volume only - never a network filesystem, never multiple API replicas writing one WAL database over shared storage.
- OpenAPI generated with Utoipa is canonical; version breaking changes and keep error codes stable with correlation IDs and idempotency keys where retries can duplicate effects.
- No secrets in Git, images, logs or responses; see the root AGENTS.md security rules.
