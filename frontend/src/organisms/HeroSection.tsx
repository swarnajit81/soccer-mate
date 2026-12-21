import { memo } from "react";
import { ButtonLink } from "@/atoms/ButtonLink";
import { Eyebrow } from "@/atoms/Eyebrow";
import { SoleplateBadge } from "@/atoms/SoleplateBadge";
import { PitchDiagram } from "@/molecules/PitchDiagram";
import { PITCH_MARKERS, PITCH_STRIPES } from "@/data/pitch";
import { SECTION_IDS } from "@/constants/sections";

const FACTS = ["5 questions", "5 surfaces", "Stores near you", "Prices online"];

export const HeroSection = memo(function HeroSection() {
  return (
    <section className="bg-dark text-bg">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.15fr_1fr] md:py-24">
        <div>
          <Eyebrow tone="accent">Football boot finder</Eyebrow>
          <h1 className="font-condensed mt-4 text-6xl leading-[0.88] font-black tracking-tight uppercase sm:text-7xl lg:text-8xl">
            The right boots for how <span className="text-accent">and where</span> you play.
          </h1>
          <p className="text-line mt-6 max-w-xl text-lg">
            Tell us your position, your pitch and your feet. Soccer Mate picks the boots that fit,
            finds them in shops near you and shows where they cost the least online.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={`#${SECTION_IDS.waitlist}`} variant="primary" size="lg">
              Get early access
            </ButtonLink>
            <ButtonLink href={`#${SECTION_IDS.howItWorks}`} variant="inverse" size="lg">
              How it works
            </ButtonLink>
          </div>
          <ul className="text-line mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
            {FACTS.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span aria-hidden="true" className="bg-accent h-2 w-2" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <PitchDiagram markers={PITCH_MARKERS} stripes={PITCH_STRIPES} />
          <div className="border-ink bg-bg text-ink absolute -top-6 right-2 flex items-center gap-3 border-2 p-3 shadow-[6px_6px_0_0_var(--color-accent)] sm:-right-10">
            <SoleplateBadge soleplate="TF" />
            <div>
              <p className="text-xs font-extrabold tracking-widest uppercase">Winger on turf</p>
              <p className="text-ink-soft text-sm">Light, grippy, rubber nubs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
