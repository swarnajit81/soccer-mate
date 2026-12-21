import { eq, lte } from "drizzle-orm";
import type { Db } from "./db/client.js";
import { brands, shoes, shoeSoleplates } from "./db/schema.js";
import type { CatalogShoe } from "./recommend/engine.js";
import type { Soleplate } from "./domain.js";

// The "repository" pattern: routes ask for shoes through this interface and do
// not know about SQL. Tests pass in a fake catalog with no database at all.
export interface Catalog {
  list(opts?: { maxPriceInr?: number }): Promise<CatalogShoe[]>;
  bySlug(slug: string): Promise<CatalogShoe | null>;
}

export function postgresCatalog(db: Db): Catalog {
  async function query(where?: ReturnType<typeof eq>) {
    const rows = await db
      .select({ shoe: shoes, brand: brands.name, soleplate: shoeSoleplates.soleplate })
      .from(shoes)
      .innerJoin(brands, eq(brands.id, shoes.brandId))
      .innerJoin(shoeSoleplates, eq(shoeSoleplates.shoeId, shoes.id))
      .where(where);

    // The join gives one row per (shoe, soleplate). Group them back into one shoe each.
    const byId = new Map<number, CatalogShoe>();
    for (const { shoe: s, brand, soleplate } of rows) {
      const existing = byId.get(s.id);
      if (existing) {
        existing.soleplates.push(soleplate as Soleplate);
        continue;
      }
      byId.set(s.id, {
        id: s.id,
        slug: s.slug,
        brand,
        model: s.model,
        tier: s.tier,
        upper: s.upper,
        fit: s.fit,
        priceInr: s.priceInr,
        soleplates: [soleplate as Soleplate],
        traits: {
          speed: s.speed,
          touch: s.touch,
          control: s.control,
          comfort: s.comfort,
          durability: s.durability,
          protection: s.protection,
        },
      });
    }
    return [...byId.values()];
  }

  return {
    list: (opts = {}) => query(opts.maxPriceInr ? lte(shoes.priceInr, opts.maxPriceInr) : undefined),
    bySlug: async (slug) => (await query(eq(shoes.slug, slug)))[0] ?? null,
  };
}
