# Soccer Mate architecture

Soccer Mate helps a player find the right football boots for their position,
play style, foot shape and surface, then shows where to buy them nearby or
online at the best price.

This document describes how the code is split, how the pieces talk to each
other, and the decisions behind that. Frontend coding rules live in
[`FRONTEND_RULES.md`](./FRONTEND_RULES.md). When the two disagree about
frontend code, the rules doc wins.

---

## 1. GitHub organisation

Everything lives under one GitHub organisation, **`soccer-mate`** (final name
to be confirmed), with one repo per deployable or shared unit.

| Repo        | What it holds                                                    | Deploys to                       | Starts in |
| ----------- | ---------------------------------------------------------------- | -------------------------------- | --------- |
| `frontend`  | React 19 SPA: landing page, quiz, results, store finder, prices  | Vercel (CDN)                     | M1        |
| `backend`   | Node + TypeScript HTTP API, Postgres, background jobs            | Render or Fly.io, then AWS (M8)  | M1        |
| `core`      | Shared domain vocabulary, Zod schemas, types, recommender engine | GitHub Packages (`@soccer-mate/core`) | M1   |
| `learning`  | Milestone notes explaining each backend, GenAI and DevOps concept | Not deployed                    | M1        |
| `ai`        | Python FastAPI service: RAG chat, evals, later our own model     | Same host as backend             | M5        |
| `infra`     | Terraform for AWS, shared GitHub Actions workflows               | Not deployed                     | M8        |

`ai` and `infra` are created when their milestone starts, not before.

### Why split repos instead of one monorepo

- It mirrors how real teams own services, which is part of the learning goal.
- Each repo gets its own CI, deploy pipeline and release cadence.
- The frontend can ship to a CDN without touching backend secrets.

The cost is that shared code must be versioned and published. That is the job
of `core` (section 3).

---

## 2. System overview

```
                         ┌──────────────────────────┐
  Browser ──HTTPS──────▶ │ frontend (Vercel CDN)    │
     │                   │ React 19 SPA             │
     │                   └──────────────────────────┘
     │  JSON over HTTPS
     ▼
  ┌──────────────────────────┐      ┌───────────────────────┐
  │ backend (Fastify API)    │────▶ │ Postgres 16           │
  │ /recommendations, /shoes │      │ + pgvector (M5)       │
  │ /stores, /prices         │      └───────────────────────┘
  │ uses @soccer-mate/core   │
  └──────────┬───────────────┘
             │                ┌───────────────────────────────┐
             ├──────────────▶ │ Google Places (nearby stores) │  M3
             ├──────────────▶ │ Flipkart, Amazon IN, Decathlon│  M4
             └──────────────▶ │ ai service (FastAPI + Claude) │  M5
                              └───────────────────────────────┘
```

The browser only ever talks to `backend`. Third-party API keys never reach
the frontend.

---

## 3. `core`: shared domain package

`core` is a framework-free TypeScript package published as
`@soccer-mate/core`. Both `frontend` and `backend` depend on it, so a quiz
answer, a soleplate code or a trait score means exactly the same thing on both
sides.

```
core/src/
  domain/        as-const vocab: SOLEPLATES, SURFACES, POSITIONS,
                 PLAY_STYLES, FOOT_WIDTHS, UPPERS, TRAITS
  schemas/       Zod schemas: quiz answers, shoe, recommendation, store, price
  types/         Types inferred from the schemas (z.infer)
  recommend/     Pure scoring engine + rule weights (no I/O)
  index.ts       Public exports only
```

Rules:

- No React, no Node APIs, no database code, no network calls. Pure functions
  and data shapes only, so it runs in the browser, in Node and in tests.
- Every public change is a semver bump with a changelog entry (Changesets).
- Breaking changes need a matching PR in `frontend` and `backend` before the
  release is tagged.
- Published to GitHub Packages on tag. Until publishing is wired up,
  consumers install it as a git dependency pinned to a tag.

The recommender engine lives here so that the frontend can show a preview
ranking offline later, and so the rules can be unit-tested in isolation.

---

## 4. `backend`

Node 22, TypeScript strict, Fastify 5, Drizzle ORM, Postgres 16, Zod 4,
Vitest. The starter code is in `apps/api` of PR #1 and moves here.

```
backend/src/
  app.ts           Builds the Fastify app (routes, plugins, error handler)
  server.ts        Starts the HTTP server
  config/          Env parsing with Zod; the only place that reads process.env
  db/              Drizzle schema, client, migrations, seed
  modules/
    shoes/         Catalogue routes + repository
    recommend/     POST /recommendations, calls core's engine
    stores/        M3: nearby store lookup, radius widening, caching
    prices/        M4: retailer price fetchers, comparison, affiliate links
    geo/           M3: country detection from IP / Accept-Language
  jobs/            M4: scheduled price refresh
test/
```

Each module owns its routes, validation (schemas from `core`), repository and
tests. Modules talk to each other through exported functions, never by reaching
into each other's tables.

### API conventions

- JSON only. Request bodies validated with the Zod schema from `core`; invalid
  input returns `400` with the Zod issues.
- Errors use one shape: `{ error: { code, message, details? } }`.
- Prices are stored in minor units (paise, cents) with an ISO 4217 currency.
- Country codes are ISO 3166-1 alpha-2.
- Versioned under `/v1` once the frontend depends on it in production.

---

## 5. `frontend`

React 19 SPA following [`FRONTEND_RULES.md`](./FRONTEND_RULES.md) exactly, the
same rules used on Onnrecord: Vite (Rolldown), TypeScript strict, Redux Toolkit
(+ RTK Query when the API is wired), Tailwind CSS v4, atomic folders, hooks
first, no component over 200 lines.

Routes (thin History API routing, no router library, per the rules):

| Path        | Page                                      | Milestone |
| ----------- | ----------------------------------------- | --------- |
| `/`         | Landing page                              | M1        |
| `/quiz`     | Five-question boot quiz                   | M1        |
| `/results`  | Ranked boots with reasons                 | M1        |
| `/boots/:slug` | Boot detail, nearby stores, prices     | M3–M4     |
| `/chat`     | AI boot advisor                           | M5        |

The frontend reads the API base URL from `src/constants/api.ts` (the only
place that touches `import.meta.env`).

**Change from PR #1:** the quiz page there was written in Next.js. It moves to
this Vite SPA so all frontend work follows one rule set. The landing page must
still be crawlable, so it will be pre-rendered to static HTML at build time
when we get to SEO work (M2).

---

## 6. `learning`

One folder per milestone with plain-English notes on each new concept, in the
order you meet it in the code. Code repos link to the relevant note from their
PR descriptions. The existing `docs/learning/m1-part1-backend-basics.md` moves
here.

---

## 7. Environments and delivery

| Environment | Frontend          | Backend                 | Database            |
| ----------- | ----------------- | ----------------------- | ------------------- |
| Local       | `vite` dev server | `tsx watch`             | Docker Compose      |
| Preview     | Vercel preview per PR | Render preview (M2) | Neon branch (M2)    |
| Production  | Vercel            | Render / Fly.io → AWS (M8) | Managed Postgres |

CI on every repo (GitHub Actions): install, typecheck, lint, test, build.
Merges to `main` deploy. `core` publishes on a version tag.

Secrets live in the host's secret store and GitHub Actions secrets, never in
the repo. Each repo has an `.env.example` listing what it needs.

---

## 8. Milestones and where they land

| Milestone | Feature                              | Repos touched             |
| --------- | ------------------------------------ | ------------------------- |
| M1        | Landing, quiz, catalogue, rule engine | frontend, backend, core, learning |
| M2        | Deploy, auth, CI/CD                  | all                       |
| M3        | Nearby stores, country detection     | backend, frontend         |
| M4        | Price comparison, affiliate links    | backend, frontend         |
| M5        | RAG AI chat                          | ai, backend, frontend     |
| M6        | Evals                                | ai                        |
| M7        | Fine-tune our own model (Python)     | ai                        |
| M8        | Terraform on AWS                     | infra                     |

---

## 9. Decision log

| Date       | Decision                                                   | Why |
| ---------- | ---------------------------------------------------------- | --- |
| 2026-12-18 | Node + TypeScript first, Python only for the AI service    | Builds on existing Node knowledge |
| 2026-12-18 | RAG over our catalogue before training our own model       | Cheaper, faster, and gives eval data for M7 |
| 2026-12-21 | GitHub org with frontend, backend, core and learning repos | Mirrors team ownership; each repo deploys on its own |
| 2026-12-21 | Frontend follows the Onnrecord `FRONTEND_RULES.md`         | One proven rule set across projects |
| 2026-12-21 | Vite SPA replaces the Next.js quiz page from PR #1         | Required by the frontend rules |
