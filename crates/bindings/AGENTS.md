# Bindings agents

Status: planned domain group; no crate code exists yet. Crates are created only with a real consumer, test or domain boundary.

Rules: thin per-platform adapters (WASM for Web/extension, UniFFI for Android). Batch calls; avoid tiny FFI operations; keep multi-step processing inside Rust; measure latency/memory/init cost before optimizing. Bindings contain no duplicated business authority.
