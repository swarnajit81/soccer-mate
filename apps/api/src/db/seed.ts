import { readFile } from "node:fs/promises";
import { sql } from "drizzle-orm";
import { createDb } from "./client.js";
import { brands, shoes, shoeSoleplates } from "./schema.js";
import { seedFileSchema } from "./seed-schema.js";

// Loads data/shoes.json into Postgres. Safe to run again and again ("idempotent"):
// rows are matched by slug and updated, not duplicated.
const raw = JSON.parse(await readFile(new URL("../../data/shoes.json", import.meta.url), "utf8"));
const parsed = seedFileSchema.safeParse(raw);
if (!parsed.success) {
  console.error("data/shoes.json has errors:\n" + JSON.stringify(parsed.error.issues, null, 2));
  process.exit(1);
}

const { db, pool } = createDb();

// A transaction: either every row is written, or none are.
await db.transaction(async (tx) => {
  for (const s of parsed.data) {
    const [brand] = await tx
      .insert(brands)
      .values({ name: s.brand })
      .onConflictDoUpdate({ target: brands.name, set: { name: s.brand } })
      .returning({ id: brands.id });

    const values = {
      slug: s.slug,
      brandId: brand!.id,
      model: s.model,
      tier: s.tier,
      upper: s.upper,
      fit: s.fit,
      weightGrams: s.weightGrams,
      releaseYear: s.releaseYear,
      priceInr: s.priceInr,
      ...s.traits,
      notes: s.notes,
      verified: s.verified,
    };
    const [shoe] = await tx
      .insert(shoes)
      .values(values)
      .onConflictDoUpdate({ target: shoes.slug, set: values })
      .returning({ id: shoes.id });

    // Replace the soleplate list so removals in the JSON are reflected too.
    await tx.delete(shoeSoleplates).where(sql`${shoeSoleplates.shoeId} = ${shoe!.id}`);
    await tx.insert(shoeSoleplates).values(s.soleplates.map((soleplate) => ({ shoeId: shoe!.id, soleplate })));
  }
});

console.log(`Seeded ${parsed.data.length} shoes`);
await pool.end();
