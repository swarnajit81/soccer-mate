import { memo } from "react";
import { SectionHeading } from "@/molecules/SectionHeading";
import { StepCard } from "@/molecules/StepCard";
import { HOW_IT_WORKS } from "@/data/steps";
import { SECTION_IDS } from "@/constants/sections";

export const HowItWorksSection = memo(function HowItWorksSection() {
  return (
    <section id={SECTION_IDS.howItWorks} className="scroll-mt-16 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="How it works"
          title="From quiz to checkout in three steps"
          intro="No spec sheets, no guesswork. Just boots that suit your game, and the cheapest place to get them."
        />
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          {HOW_IT_WORKS.map((step) => (
            <StepCard key={step.number} step={step} />
          ))}
        </ol>
      </div>
    </section>
  );
});
