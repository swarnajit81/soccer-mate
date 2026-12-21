import { defineConfig } from "drizzle-kit";

// drizzle-kit reads this to turn src/db/schema.ts into SQL migration files.
export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: { url: process.env.DATABASE_URL ?? "postgres://soccer:soccer@localhost:5432/soccer_mate" },
});
