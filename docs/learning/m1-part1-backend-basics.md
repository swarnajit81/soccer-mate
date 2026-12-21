# M1 part 1: from frontend to backend

This explains what was built in the first M1 session and why. Read it with the code open.

## 1. A monorepo with pnpm workspaces

`pnpm-workspace.yaml` says every folder in `apps/` is its own package. One `pnpm install` at the root installs everything, and `pnpm --filter @soccer-mate/api <script>` runs a script in one package. The frontend and backend live side by side but deploy separately later (M2).

## 2. Postgres and schema design (`apps/api/src/db/schema.ts`)

A relational database stores data in tables with fixed columns, and the database itself enforces rules. Things to notice:

- **Enums** (`soleplate`, `foot_width`, `upper_material`): Postgres refuses any value not in the list. Same idea as a TypeScript union, but enforced at the storage layer, so a bug in any client can't write junk.
- **Check constraints**: `price_positive` and `scores_in_range` mean a trait score of 7 can never get in.
- **Foreign keys**: `shoes.brand_id` must point at a real row in `brands`.
- **Many-to-many**: one boot comes in several soleplates (FG, AG, TF). Instead of a comma-separated string, there is a separate `shoe_soleplates` table with one row per (shoe, soleplate). Its primary key is both columns together, so the same pair can't appear twice. This is called a join table.
- **One row per tier**: Vapor 16 Elite and Vapor 16 Academy are different rows, because weight, upper and price differ.

## 3. Migrations (`apps/api/drizzle/`)

You never edit the live database by hand. You change `schema.ts`, run `pnpm db:generate`, and drizzle-kit writes a numbered SQL file with the difference. `pnpm db:migrate` applies the files that haven't run yet and records them in `__drizzle_migrations`. That's how your laptop, CI and production all end up with the same tables. Open `drizzle/0000_init.sql` to see the SQL that Drizzle wrote for you.

## 4. Seeding and idempotency (`src/db/seed.ts`)

The seed reads `data/shoes.json`, validates it with Zod, then writes it inside a **transaction** (all rows or none). It uses `INSERT ... ON CONFLICT (slug) DO UPDATE`, an "upsert", so running it twice updates rows instead of duplicating them. A job you can safely re-run is **idempotent**. This matters a lot in M4 when price jobs run every day.

## 5. The API (`src/app.ts`)

Fastify maps a method and path to a function, much like a router in Next.js. Two habits worth copying:

- **Validate at the edge.** `quizSchema.safeParse(req.body)` turns untrusted JSON into typed data, or returns a 400 with the exact problem. After that line, TypeScript knows the shape is right.
- **`buildApp` vs `server.ts`.** Building the app and starting the server are separate, so tests can call `app.inject()` to fake HTTP requests without opening a port.

## 6. The repository pattern (`src/catalog.ts`)

Routes ask a `Catalog` interface for shoes and never see SQL. In production it's backed by Postgres; in `test/app.test.ts` it's a plain array. This is **dependency injection**: pass in what a function needs instead of importing it directly. It also means the M5 AI can call the same catalogue as a tool.

The SQL join returns one row per (shoe, soleplate), so `postgresCatalog` groups the rows back into one object per shoe.

## 7. The recommender (`src/recommend/`)

No AI yet, on purpose. `rules.ts` holds every tunable number:

1. **Position weights**: how much each trait (speed, touch, control, comfort, durability, protection) matters per position. Each row adds up to 1.
2. **Play style boost**: adds weight to some traits, then rescales.
3. **Surface fit**: which soleplate is safe on which surface, and how well. FG studs indoors score nothing, so that boot is dropped.
4. **Width fit**: 1 for a match, 0.85 one step off, 0.6 two steps off; leather and knit get a small bonus because they stretch.

Score = weighted trait average × surface fit × width fit, shown as 0 to 100. Ties go to the cheaper boot.

`engine.ts` is made of **pure functions** (same input, same output, no database), which is why its tests run in milliseconds. These rules are the baseline the M5 AI chat has to beat.

## 8. Tests (`apps/api/test/`)

Vitest, the same API as Jest. `engine.test.ts` checks the rules (a winger gets the speed boot, a defender the protective one; FG is never suggested indoors). `app.test.ts` checks the HTTP layer with a fake catalogue. Run `pnpm test`.

## Your homework for the rest of M1

1. **Check and grow the catalogue.** 27 starter boots are in `data/shoes.json`, all `verified: false`. Check each against the brand site (price, soleplates, fit), set `verified: true`, and add boots you see on Kolkata pitches until you reach about 100. Budget brands matter: Nivia, Kipsta, Vector X and others.
2. **Tune the rules.** Run the quiz with your turf group's real answers. When a pick looks wrong, change a number in `rules.ts` and add a test that pins the right answer.
3. **Read the SQL.** Run `psql postgres://soccer:soccer@localhost/soccer_mate` and try `select brand_id, model, tier, price_inr from shoes order by price_inr;`.
