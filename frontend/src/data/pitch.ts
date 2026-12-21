import type { PitchMarker } from "@/types/domain";

/** Marker positions on the 300 × 420 hero pitch. */
export const PITCH_MARKERS: readonly PitchMarker[] = [
  { id: "gk", label: "GK", x: 150, y: 384 },
  { id: "lcb", label: "DEF", x: 95, y: 318 },
  { id: "rcb", label: "DEF", x: 205, y: 318 },
  { id: "mid", label: "MID", x: 150, y: 238 },
  { id: "lw", label: "WING", x: 58, y: 150, active: true },
  { id: "rw", label: "WING", x: 242, y: 150 },
  { id: "st", label: "ST", x: 150, y: 96 },
];

export const PITCH_STRIPES = 7;
