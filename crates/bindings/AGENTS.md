# Bindings agents

Rules: thin per-platform adapters (WASM for Web/extension, UniFFI for Android). Batch calls; avoid tiny FFI operations; keep multi-step processing inside Rust; measure latency/memory/init cost before optimizing. Bindings contain no duplicated business authority.
