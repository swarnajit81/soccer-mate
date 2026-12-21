import { z } from "zod";
import { SOLEPLATES, FOOT_WIDTHS, UPPERS } from "../domain.js";

// Zod checks data/shoes.json before it touches the database, so a typo like
// "fit": "wdie" fails loudly with the row and field instead of a vague SQL error.
const traitScore = z.number().int().min(1).max(5);

export const seedShoeSchema = z.object({
  brand: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/, "lowercase letters, digits and dashes only"),
  model: z.string().min(1),
  tier: z.string().min(1),
  upper: z.enum(UPPERS),
  fit: z.enum(FOOT_WIDTHS),
  weightGrams: z.number().int().positive().nullable(),
  releaseYear: z.number().int().min(2015).max(2030),
  priceInr: z.number().int().positive(),
  soleplates: z.array(z.enum(SOLEPLATES)).min(1),
  traits: z.object({
    speed: traitScore,
    touch: traitScore,
    control: traitScore,
    comfort: traitScore,
    durability: traitScore,
    protection: traitScore,
  }),
  notes: z.string().nullable(),
  verified: z.boolean(),
});

export const seedFileSchema = z.array(seedShoeSchema).superRefine((rows, ctx) => {
  const seen = new Set<string>();
  rows.forEach((row, i) => {
    if (seen.has(row.slug)) ctx.addIssue({ code: "custom", path: [i, "slug"], message: `duplicate slug ${row.slug}` });
    seen.add(row.slug);
  });
});
export type SeedShoe = z.infer<typeof seedShoeSchema>;
