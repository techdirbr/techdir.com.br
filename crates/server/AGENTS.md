# Server agents

Rules: server-only crates (application services, SQLite persistence, auth adapter, jobs, config). Never let client-safe crates depend on these. Transactions are short, migrations are a controlled step, and jobs/outbox effects are idempotent. No destructive production migration without authorization.
