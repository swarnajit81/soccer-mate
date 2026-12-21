import { memo } from "react";
import { SectionHeading } from "@/molecules/SectionHeading";
import { SurfaceCard } from "@/molecules/SurfaceCard";
import { SURFACES } from "@/data/surfaces";
import { SECTION_IDS } from "@/constants/sections";

export const SurfacesSection = memo(function SurfacesSection() {
  return (
    <section
      id={SECTION_IDS.surfaces}
      className="border-ink bg-surface scroll-mt-16 border-y-2 py-20"
    >
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Surfaces"
          title="Your pitch decides your studs"
          intro="The wrong sole wears out fast and can hurt your knees and ankles. We match the soleplate to where you actually play."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {SURFACES.map((s) => (
            <li key={s.soleplate}>
              <SurfaceCard surface={s} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});
