import type { Position, PlayStyle, Surface, Soleplate, FootWidth, Trait } from "../domain.js";

// ---------------------------------------------------------------------------
// The "brain" of M1 is a set of hand-written rules, not AI. That is on purpose:
// these rules become the baseline that the M5 AI chat has to beat.
// Every number here is a guess you should tune with your team's feedback.
// ---------------------------------------------------------------------------

/** How much each trait matters per position. Each row adds up to 1. */
export const POSITION_WEIGHTS: Record<Position, Record<Trait, number>> = {
  goalkeeper: { speed: 0.0, touch: 0.15, control: 0.2, comfort: 0.3, durability: 0.15, protection: 0.2 },
  defender: { speed: 0.05, touch: 0.1, control: 0.15, comfort: 0.15, durability: 0.25, protection: 0.3 },
  midfielder: { speed: 0.1, touch: 0.3, control: 0.3, comfort: 0.2, durability: 0.1, protection: 0.0 },
  winger: { speed: 0.45, touch: 0.2, control: 0.15, comfort: 0.1, durability: 0.1, protection: 0.0 },
  striker: { speed: 0.3, touch: 0.25, control: 0.25, comfort: 0.1, durability: 0.1, protection: 0.0 },
};

/** Extra weight added on top of the position weights, then everything is rescaled. */
export const PLAY_STYLE_BOOST: Record<PlayStyle, Partial<Record<Trait, number>>> = {
  speed: { speed: 0.2 },
  control: { touch: 0.1, control: 0.1 },
  power: { control: 0.1, protection: 0.1 },
  all_round: {},
};

/**
 * Which soleplates work on each surface, and how well (1 = made for it).
 * Example: FG studs on artificial grass work but grip too much and wear fast,
 * so they score 0.8. A soleplate missing from the list is unsafe there.
 */
export const SURFACE_FIT: Record<Surface, Partial<Record<Soleplate, number>>> = {
  natural_grass: { FG: 1, AG: 0.85 },
  artificial_grass: { AG: 1, FG: 0.8, TF: 0.7 },
  hard_ground: { HG: 1, TF: 0.9, AG: 0.75 },
  turf: { TF: 1, AG: 0.6 },
  indoor: { IC: 1, TF: 0.6 },
};

const WIDTH_ORDER: FootWidth[] = ["narrow", "standard", "wide"];

/** 1 when the boot's fit matches the foot, lower the further apart they are. */
export function widthFit(foot: FootWidth, boot: FootWidth): number {
  const gap = Math.abs(WIDTH_ORDER.indexOf(foot) - WIDTH_ORDER.indexOf(boot));
  return [1, 0.85, 0.6][gap]!;
}
