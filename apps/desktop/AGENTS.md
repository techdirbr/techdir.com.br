# Desktop agent guidance

Status: planned folder; no Iced code has been implemented yet. Desktop is conditional ("se houver justificativa") and does not block the first launch.

Planned stack: Rust (stable) + Iced, Tokio only where needed, reqwest, a maintained WebSocket client, serde, tracing, `directories`, `keyring`, `cargo nextest`; `cargo-dist` only after a distribution strategy exists.

Rules:

- The UI shell is not the domain core: consume shared Rust crates natively.
- Iced is experimental per its own documentation: prove UI, accessibility, i18n, complex tables, installers, signing and updates before promising broad support.
- Supported OS/architectures are `OPEN-021`; do not assume them.
- Credentials use the OS keyring; no server secret in the app.
