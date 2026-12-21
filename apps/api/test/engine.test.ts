import { describe, it, expect } from "vitest";
import { recommend, scoreShoe, traitWeights, bestSoleplate } from "../src/recommend/engine.js";
import { quizSchema, type QuizAnswers } from "../src/recommend/quiz-schema.js";
import { shoe } from "./fixtures.js";

const winger: QuizAnswers = { position: "winger", surface: "natural_grass", footWidth: "standard", playStyle: "all_round", budgetInr: 30000 };

describe("traitWeights", () => {
  it("always adds up to 1, even with a play style boost", () => {
    const w = traitWeights({ position: "defender", playStyle: "speed" });
    expect(Object.values(w).reduce((a, b) => a + b, 0)).toBeCloseTo(1);
  });
});

describe("bestSoleplate", () => {
  it("picks AG over FG on artificial grass", () => {
    expect(bestSoleplate(shoe({ soleplates: ["FG", "AG"] }), "artificial_grass")?.soleplate).toBe("AG");
  });
  it("returns null when no soleplate is safe (FG studs indoors)", () => {
    expect(bestSoleplate(shoe({ soleplates: ["FG"] }), "indoor")).toBeNull();
  });
});

describe("scoreShoe", () => {
  it("drops boots over budget", () => {
    expect(scoreShoe(shoe({ priceInr: 9000 }), { ...winger, budgetInr: 8000 })).toBeNull();
  });
  it("scores a perfect boot at 100", () => {
    const perfect = shoe({ traits: { speed: 5, touch: 5, control: 5, comfort: 5, durability: 5, protection: 5 } });
    expect(scoreShoe(perfect, winger)?.score).toBe(100);
  });
  it("penalises a narrow boot for a wide foot", () => {
    const narrow = scoreShoe(shoe({ fit: "narrow" }), { ...winger, footWidth: "wide" })!;
    const wide = scoreShoe(shoe({ fit: "wide" }), { ...winger, footWidth: "wide" })!;
    expect(narrow.score).toBeLessThan(wide.score);
  });
});

describe("recommend", () => {
  it("ranks a speed boot first for a winger and a protective boot first for a defender", () => {
    const speedBoot = shoe({ traits: { speed: 5, protection: 1 } });
    const tankBoot = shoe({ traits: { speed: 1, protection: 5, durability: 5 } });
    expect(recommend([tankBoot, speedBoot], winger)[0]!.shoe.id).toBe(speedBoot.id);
    expect(recommend([speedBoot, tankBoot], { ...winger, position: "defender" })[0]!.shoe.id).toBe(tankBoot.id);
  });
  it("returns at most 5 and breaks ties with the cheaper boot", () => {
    const boots = Array.from({ length: 8 }, (_, i) => shoe({ priceInr: 8000 - i * 500 }));
    const out = recommend(boots, winger);
    expect(out).toHaveLength(5);
    expect(out[0]!.shoe.priceInr).toBe(4500);
  });
});

describe("quizSchema", () => {
  it("fills defaults and rejects unknown positions", () => {
    expect(quizSchema.parse({ position: "striker", surface: "turf", budgetInr: 5000 }).playStyle).toBe("all_round");
    expect(quizSchema.safeParse({ position: "libero", surface: "turf", budgetInr: 5000 }).success).toBe(false);
  });
});
