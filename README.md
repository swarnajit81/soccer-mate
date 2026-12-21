# Soccer Mate

Find the right football boots for how and where you play. Milestone 1: a five-question quiz that ranks boots from our own catalogue with simple rules.

## Layout

```
apps/api   Node + TypeScript API (Fastify, Drizzle ORM, Postgres, Zod, Vitest)
apps/web   Next.js quiz page
docs/learning   Notes explaining each concept as we build
```

## Run it locally

You need Node 22+, pnpm (`npm i -g pnpm`) and Docker.

```bash
pnpm install
docker compose up -d                   # starts Postgres on port 5432
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
pnpm --filter @soccer-mate/api db:migrate   # creates the tables
pnpm --filter @soccer-mate/api db:seed      # loads apps/api/data/shoes.json
pnpm dev:api                           # http://localhost:4000
pnpm dev:web                           # http://localhost:3000 (second terminal)
pnpm test
```

Try the API directly:

```bash
curl -s localhost:4000/recommendations -H 'content-type: application/json' \
  -d '{"position":"winger","surface":"turf","footWidth":"wide","budgetInr":8000}'
```

## API

| Method | Path | What it does |
| --- | --- | --- |
| GET | `/health` | Liveness check |
| GET | `/shoes?maxPriceInr=8000` | List the catalogue |
| GET | `/shoes/:slug` | One boot |
| POST | `/recommendations` | Quiz answers in, top 5 boots with score and reasons out |

## The catalogue

Boots live in `apps/api/data/shoes.json`. Add or edit rows there and run `db:seed` again. Every row starts as `"verified": false`: specs, trait scores and prices are first drafts and need checking against the brand site before launch.
