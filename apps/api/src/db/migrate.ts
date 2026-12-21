import { migrate } from "drizzle-orm/node-postgres/migrator";
import { createDb } from "./client.js";

// Applies every SQL file in ./drizzle that has not run yet, in order.
// Drizzle records what ran in a table called __drizzle_migrations.
const { db, pool } = createDb();
await migrate(db, { migrationsFolder: "./drizzle" });
console.log("Migrations applied");
await pool.end();
