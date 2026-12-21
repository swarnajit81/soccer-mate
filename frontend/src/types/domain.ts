// Domain vocabulary. Mirrors apps/api/src/domain.ts and will be imported from
// @soccer-mate/core once that package is published (see ARCHITECTURE.md §3).

export type Soleplate = "FG" | "AG" | "HG" | "TF" | "IC";

export type Position = "goalkeeper" | "defender" | "midfielder" | "winger" | "striker";

export interface SurfaceGuide {
  soleplate: Soleplate;
  name: string;
  playsOn: string;
  studs: string;
}

export interface PositionGuide {
  position: Position;
  label: string;
  shortLabel: string;
  priorities: readonly string[];
}

export interface HowItWorksStep {
  number: number;
  title: string;
  body: string;
}

export interface PricePreviewRow {
  id: string;
  seller: string;
  detail: string;
  price: number;
  best?: boolean;
}

export interface PitchMarker {
  id: string;
  label: string;
  x: number;
  y: number;
  active?: boolean;
}
