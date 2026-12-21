# Soccer Mate frontend

React 19 SPA. Read [`../FRONTEND_RULES.md`](../FRONTEND_RULES.md) before writing code, and
[`../ARCHITECTURE.md`](../ARCHITECTURE.md) for how this fits with the backend and core repos.

This folder becomes the root of the `frontend` repo in the Soccer Mate GitHub organisation.

```bash
npm install
cp .env.example .env.local
npm run dev          # http://localhost:5173
npm test             # Vitest
npm run typecheck
npm run lint
npm run build
```

## What's here

- `/` landing page: hero, how it works, surfaces, positions, stores and prices, early-access form.
- The early-access form keeps the email in this browser only. It gets a backend endpoint in M2.
- Domain types in `src/types/domain.ts` mirror the API and move to `@soccer-mate/core` later.
