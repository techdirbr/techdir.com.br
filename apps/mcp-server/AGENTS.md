# MCP server agent guidance

Status: planned folder; no MCP code has been implemented yet.

Planned stack: Rust + `rmcp`. Transports: `stdio` for local agent integration; Streamable HTTP for remote access with TLS and authentication/authorization.

Rules:

- Call the same application services as the API; never duplicate business rules or access the database through a parallel path.
- Tools carry clear schemas; authentication/authorization per user/client with minimum scopes; input validation and rate limits.
- Destructive or high-impact operations require confirmation/approval; audit without logging secrets or sensitive content.
- Do not expose administrative tools by default; MCP is an integration surface, not a bypass of the API security model.
