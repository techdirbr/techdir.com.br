# Web agent guidance

Status: planned folder; no Next.js code has been implemented yet.

Planned stack: Next.js App Router + React + TypeScript (strict), Tailwind CSS, shadcn/ui + Radix UI, Zod, React Hook Form, TanStack Query for complex remote state, `next-intl` for six locales, Vitest + Playwright. Library choices are proposals from the architecture bootstrap; lint/format strategy (ESLint vs Biome) remains pending per the root `AGENTS.md`.

Rules:

- Server Components by default; Client Components only for browser interaction/local state/browser APIs.
- Server Actions/Route Handlers are never a substitute for the Rust backend; any BFF role must be documented.
- Public pages are server-rendered/indexable only from the public projection; never render private e-mail/telephone or arbitrary HTML from profile fields.
- Components consume semantic design tokens (`packages/design-tokens`), never brand-scale color names or hardcoded brand colors.
- Locale-prefixed routes, `hreflang`, canonical URLs and per-locale sitemaps; no fabricated profile translations.
- The browser never receives a server secret.
