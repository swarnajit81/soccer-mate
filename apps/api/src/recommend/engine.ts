import { TRAITS, type Trait, type TraitScores, type Soleplate, type FootWidth, type Upper } from "../domain.js";
import { POSITION_WEIGHTS, PLAY_STYLE_BOOST, SURFACE_FIT, widthFit } from "./rules.js";
import type { QuizAnswers } from "./quiz-schema.js";

export type CatalogShoe = {
  id: number;
  slug: string;
  brand: string;
  model: string;
  tier: string;
  upper: Upper;
  fit: FootWidth;
  priceInr: number;
  soleplates: Soleplate[];
  traits: TraitScores;
};

export type Recommendation = {
  shoe: CatalogShoe;
  /** 0 to 100 */
  score: number;
  /** The soleplate to buy for this surface. */
  soleplate: Soleplate;
  reasons: string[];
};

const TRAIT_LABEL: Record<Trait, string> = {
  speed: "speed",
  touch: "ball touch",
  control: "control",
  comfort: "comfort",
  durability: "durability",
  protection: "protection",
};

/** Position weights plus play style boost, rescaled so they add up to 1. */
export function traitWeights(answers: Pick<QuizAnswers, "position" | "playStyle">): Record<Trait, number> {
  const base = POSITION_WEIGHTS[answers.position];
  const boost = PLAY_STYLE_BOOST[answers.playStyle];
  const raw = Object.fromEntries(TRAITS.map((t) => [t, base[t] + (boost[t] ?? 0)])) as Record<Trait, number>;
  const total = TRAITS.reduce((sum, t) => sum + raw[t], 0);
  return Object.fromEntries(TRAITS.map((t) => [t, raw[t] / total])) as Record<Trait, number>;
}

/** Best soleplate this boot offers for the surface, or null if none is safe. */
export function bestSoleplate(shoe: CatalogShoe, surface: QuizAnswers["surface"]): { soleplate: Soleplate; fit: number } | null {
  const table = SURFACE_FIT[surface];
  let best: { soleplate: Soleplate; fit: number } | null = null;
  for (const sp of shoe.soleplates) {
    const fit = table[sp];
    if (fit !== undefined && (!best || fit > best.fit)) best = { soleplate: sp, fit };
  }
  return best;
}

export function scoreShoe(shoe: CatalogShoe, answers: QuizAnswers): Recommendation | null {
  if (shoe.priceInr > answers.budgetInr) return null;
  const surface = bestSoleplate(shoe, answers.surface);
  if (!surface) return null;

  const weights = traitWeights(answers);
  // Weighted average of 1-5 trait scores, turned into 0-1.
  const traitScore = TRAITS.reduce((sum, t) => sum + weights[t] * shoe.traits[t], 0) / 5;
  // Leather and knit stretch a little, which softens a fit mismatch.
  let fit = widthFit(answers.footWidth, shoe.fit);
  if (fit < 1 && shoe.upper !== "synthetic") fit = Math.min(1, fit + 0.05);

  const score = Math.round(traitScore * surface.fit * fit * 1000) / 10;

  // Reasons: the two traits that contributed most for this player.
  const top = [...TRAITS]
    .sort((a, b) => weights[b] * shoe.traits[b] - weights[a] * shoe.traits[a])
    .slice(0, 2)
    .filter((t) => shoe.traits[t] >= 4)
    .map((t) => TRAIT_LABEL[t]);
  const reasons: string[] = [];
  if (top.length) reasons.push(`Strong on ${top.join(" and ")}, which ${top.length === 1 ? "matters" : "matter"} most for a ${answers.position}`);
  reasons.push(
    surface.fit === 1
      ? `${surface.soleplate} soleplate is made for this surface`
      : `${surface.soleplate} soleplate works here but is not ideal`,
  );
  const fitLabel = shoe.fit[0]!.toUpperCase() + shoe.fit.slice(1);
  if (fit === 1) reasons.push(`${fitLabel} fit matches your foot`);
  else reasons.push(`${fitLabel} fit, so try it on before buying`);

  return { shoe, score, soleplate: surface.soleplate, reasons };
}

/** Scores every boot, drops the ones that do not fit, returns the best `limit`. */
export function recommend(catalog: CatalogShoe[], answers: QuizAnswers, limit = 5): Recommendation[] {
  return catalog
    .map((shoe) => scoreShoe(shoe, answers))
    .filter((r): r is Recommendation => r !== null)
    // Highest score first; on a tie, the cheaper boot wins.
    .sort((a, b) => b.score - a.score || a.shoe.priceInr - b.shoe.priceInr)
    .slice(0, limit);
}
