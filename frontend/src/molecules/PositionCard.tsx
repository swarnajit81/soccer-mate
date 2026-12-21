import { memo } from "react";
import type { PositionGuide } from "@/types/domain";

export interface PositionCardProps {
  guide: PositionGuide;
}

export const PositionCard = memo(function PositionCard({ guide }: PositionCardProps) {
  return (
    <article className="border-bg bg-dark-2 flex h-full flex-col border-2 p-5" data-reveal>
      <p className="font-condensed text-accent text-4xl font-black">{guide.shortLabel}</p>
      <h3 className="text-bg mt-1 text-lg font-extrabold">{guide.label}</h3>
      <ul className="text-line mt-4 space-y-2 text-sm">
        {guide.priorities.map((p) => (
          <li key={p} className="flex gap-2">
            <span aria-hidden="true" className="bg-accent mt-2 h-1.5 w-1.5 shrink-0" />
            {p}
          </li>
        ))}
      </ul>
    </article>
  );
});
