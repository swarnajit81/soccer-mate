import { describe, it, expect } from "vitest";
import { buildApp } from "../src/app.js";
import type { Catalog } from "../src/catalog.js";
import { shoe } from "./fixtures.js";

// A fake catalog in memory: the API is tested without a database.
const boots = [shoe({ slug: "fast-one", traits: { speed: 5 } }), shoe({ slug: "turf-one", soleplates: ["TF"], priceInr: 2000 })];
const catalog: Catalog = {
  list: async ({ maxPriceInr } = {}) => boots.filter((b) => !maxPriceInr || b.priceInr <= maxPriceInr),
  bySlug: async (slug) => boots.find((b) => b.slug === slug) ?? null,
};
const app = buildApp({ catalog });

describe("POST /recommendations", () => {
  it("returns ranked results", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/recommendations",
      payload: { position: "winger", surface: "turf", budgetInr: 10000 },
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().results.map((r: { shoe: { slug: string } }) => r.shoe.slug)).toEqual(["turf-one"]);
  });
  it("rejects bad input with 400", async () => {
    const res = await app.inject({ method: "POST", url: "/recommendations", payload: { position: "winger" } });
    expect(res.statusCode).toBe(400);
  });
});

describe("GET /shoes/:slug", () => {
  it("404s for unknown shoes", async () => {
    expect((await app.inject({ url: "/shoes/nope" })).statusCode).toBe(404);
  });
});
