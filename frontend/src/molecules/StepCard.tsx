import { memo } from "react";
import type { HowItWorksStep } from "@/types/domain";

export interface StepCardProps {
  step: HowItWorksStep;
}

export const StepCard = memo(function StepCard({ step }: StepCardProps) {
  return (
    <li className="border-ink bg-bg-soft relative border-2 p-6 pt-10" data-reveal>
      <span className="border-ink bg-accent font-condensed absolute -top-6 left-6 flex h-12 w-12 items-center justify-center border-2 text-2xl font-black">
        {step.number}
      </span>
      <h3 className="text-xl font-extrabold">{step.title}</h3>
      <p className="text-ink-soft mt-2">{step.body}</p>
    </li>
  );
});
