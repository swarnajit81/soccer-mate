import { pgTable, pgEnum, serial, integer, text, smallint, boolean, primaryKey, uniqueIndex, check } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { SOLEPLATES, FOOT_WIDTHS, UPPERS } from "../domain.js";

// Postgres enums: the database itself refuses any value not in the list.
export const soleplateEnum = pgEnum("soleplate", SOLEPLATES);
export const widthEnum = pgEnum("foot_width", FOOT_WIDTHS);
export const upperEnum = pgEnum("upper_material", UPPERS);

export const brands = pgTable("brands", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
});

// One row per boot model and tier, e.g. "Mercurial Vapor 16 Elite".
// The same model at a cheaper tier (Academy, Club) is its own row because
// weight, upper and price all change between tiers.
const score = (name: string) => smallint(name).notNull();

export const shoes = pgTable(
  "shoes",
  {
    id: serial("id").primaryKey(),
    slug: text("slug").notNull(),
    brandId: integer("brand_id").notNull().references(() => brands.id),
    model: text("model").notNull(),
    tier: text("tier").notNull(),
    upper: upperEnum("upper").notNull(),
    fit: widthEnum("fit").notNull(),
    weightGrams: smallint("weight_grams"),
    releaseYear: smallint("release_year").notNull(),
    priceInr: integer("price_inr").notNull(),
    speed: score("speed"),
    touch: score("touch"),
    control: score("control"),
    comfort: score("comfort"),
    durability: score("durability"),
    protection: score("protection"),
    notes: text("notes"),
    // false until a human has checked specs and price against the brand site.
    verified: boolean("verified").notNull().default(false),
  },
  (t) => [
    uniqueIndex("shoes_slug_idx").on(t.slug),
    check("price_positive", sql`${t.priceInr} > 0`),
    check(
      "scores_in_range",
      sql`${t.speed} between 1 and 5 and ${t.touch} between 1 and 5 and ${t.control} between 1 and 5
          and ${t.comfort} between 1 and 5 and ${t.durability} between 1 and 5 and ${t.protection} between 1 and 5`,
    ),
  ],
);

// Many-to-many: a boot can come in several soleplates (FG, AG, TF...).
export const shoeSoleplates = pgTable(
  "shoe_soleplates",
  {
    shoeId: integer("shoe_id").notNull().references(() => shoes.id, { onDelete: "cascade" }),
    soleplate: soleplateEnum("soleplate").notNull(),
  },
  (t) => [primaryKey({ columns: [t.shoeId, t.soleplate] })],
);
