import { memo } from "react";
import { PriceRow } from "@/molecules/PriceRow";
import { SectionHeading } from "@/molecules/SectionHeading";
import { PRICE_PREVIEW } from "@/data/pricePreview";
import { SECTION_IDS } from "@/constants/sections";

const POINTS = [
  "Shops near you first, with a wider radius one tap away",
  "Online prices for the country you're in",
  "In-stock sizes before you make the trip",
];

export const PricesSection = memo(function PricesSection() {
  return (
    <section id={SECTION_IDS.prices} className="scroll-mt-16 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Stores and prices"
            title="Try them on nearby. Or buy for less online."
          />
          <ul className="mt-6 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex gap-3 text-lg">
                <span aria-hidden="true" className="bg-pitch mt-2.5 h-2 w-2 shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <figure className="border-ink bg-surface border-2 p-5" data-reveal>
          <figcaption className="flex items-baseline justify-between gap-4">
            <span className="font-extrabold">Your top pick, size UK 8</span>
            <span className="text-mute text-xs font-bold tracking-widest uppercase">
              Illustration
            </span>
          </figcaption>
          <ul className="mt-4 space-y-3">
            {PRICE_PREVIEW.map((row) => (
              <PriceRow key={row.id} row={row} />
            ))}
          </ul>
        </figure>
      </div>
    </section>
  );
});
