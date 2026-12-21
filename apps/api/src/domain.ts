// Shared vocabulary for the whole app. Keeping these as `as const` arrays lets us
// use the same list for TypeScript types, Postgres enums, and Zod validation.

/** Soleplate types printed on the box. */
export const SOLEPLATES = ["FG", "AG", "HG", "TF", "IC"] as const;
export type Soleplate = (typeof SOLEPLATES)[number];

/** What the player actually plays on. A surface is not the same as a soleplate. */
export const SURFACES = ["natural_grass", "artificial_grass", "hard_ground", "turf", "indoor"] as const;
export type Surface = (typeof SURFACES)[number];

export const POSITIONS = ["goalkeeper", "defender", "midfielder", "winger", "striker"] as const;
export type Position = (typeof POSITIONS)[number];

export const PLAY_STYLES = ["speed", "control", "power", "all_round"] as const;
export type PlayStyle = (typeof PLAY_STYLES)[number];

export const FOOT_WIDTHS = ["narrow", "standard", "wide"] as const;
export type FootWidth = (typeof FOOT_WIDTHS)[number];

export const UPPERS = ["leather", "synthetic", "knit"] as const;
export type Upper = (typeof UPPERS)[number];

/** Each boot gets a 1-5 score for these traits. They drive the ranking. */
export const TRAITS = ["speed", "touch", "control", "comfort", "durability", "protection"] as const;
export type Trait = (typeof TRAITS)[number];
export type TraitScores = Record<Trait, number>;
