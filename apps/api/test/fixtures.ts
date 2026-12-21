import type { CatalogShoe } from "../src/recommend/engine.js";
import type { TraitScores } from "../src/domain.js";

let nextId = 1;
const avg: TraitScores = { speed: 3, touch: 3, control: 3, comfort: 3, durability: 3, protection: 3 };

/** Builds a fake shoe; override only what a test cares about. */
export function shoe(over: Partial<Omit<CatalogShoe, "traits">> & { traits?: Partial<TraitScores> } = {}): CatalogShoe {
  const id = nextId++;
  return {
    id,
    slug: `shoe-${id}`,
    brand: "TestBrand",
    model: `Model ${id}`,
    tier: "Pro",
    upper: "synthetic",
    fit: "standard",
    priceInr: 5000,
    soleplates: ["FG"],
    ...over,
    traits: { ...avg, ...over.traits },
  };
}
