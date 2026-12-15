# Communication agents

Rules: `chat` must not depend on `recruitment`. `chat-protocol` owns versioned DTOs/commands/events. REST for history/recovery, WebSocket for realtime, push for offline; one primary send channel with idempotent client-generated IDs, cursor/sequence sync, outbox/dedup and exponential backoff with jitter. Never log message content. Server authorizes per conversation. E2EE only by ADR with a threat model - never improvise cryptography.
