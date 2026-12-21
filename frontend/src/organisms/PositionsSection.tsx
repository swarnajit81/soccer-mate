import { memo } from "react";
import { PositionCard } from "@/molecules/PositionCard";
import { SectionHeading } from "@/molecules/SectionHeading";
import { POSITIONS } from "@/data/positions";
import { SECTION_IDS } from "@/constants/sections";

export const PositionsSection = memo(function PositionsSection() {
  return (
    <section id={SECTION_IDS.positions} className="bg-dark scroll-mt-16 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          tone="dark"
          eyebrow="Positions"
          title="Every role asks something different"
          intro="A centre-back and a winger shouldn't wear the same boot. We weigh what matters for yours."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {POSITIONS.map((p) => (
            <li key={p.position}>
              <PositionCard guide={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});
