import type { SurfaceGuide } from "@/types/domain";

export const SURFACES: readonly SurfaceGuide[] = [
  {
    soleplate: "FG",
    name: "Firm ground",
    playsOn: "Natural grass, dry to slightly wet",
    studs: "Bladed or conical studs that bite into soft soil",
  },
  {
    soleplate: "AG",
    name: "Artificial grass",
    playsOn: "Long-pile 3G and 4G pitches with rubber infill",
    studs: "More, shorter, hollow studs that release from the fibres",
  },
  {
    soleplate: "HG",
    name: "Hard ground",
    playsOn: "Hard, dry, bumpy pitches and worn grass",
    studs: "Many short rubber studs that spread the pressure",
  },
  {
    soleplate: "TF",
    name: "Turf",
    playsOn: "Short-pile astro, cages and five-a-side",
    studs: "Rubber nubs across the whole sole",
  },
  {
    soleplate: "IC",
    name: "Indoor court",
    playsOn: "Futsal and sports-hall floors",
    studs: "Flat gum rubber that grips and leaves no marks",
  },
];
