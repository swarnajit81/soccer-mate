import { memo } from "react";
import { SoleplateBadge } from "@/atoms/SoleplateBadge";
import type { SurfaceGuide } from "@/types/domain";

export interface SurfaceCardProps {
  surface: SurfaceGuide;
}

export const SurfaceCard = memo(function SurfaceCard({ surface }: SurfaceCardProps) {
  return (
    <article className="border-ink bg-bg-soft flex h-full flex-col border-2 p-5" data-reveal>
      <div className="flex items-center justify-between gap-3">
        <SoleplateBadge soleplate={surface.soleplate} />
        <h3 className="text-right text-lg leading-tight font-extrabold">{surface.name}</h3>
      </div>
      <dl className="mt-5 space-y-3 text-sm">
        <div>
          <dt className="text-mute text-xs font-bold tracking-widest uppercase">Plays on</dt>
          <dd className="text-ink mt-1">{surface.playsOn}</dd>
        </div>
        <div>
          <dt className="text-mute text-xs font-bold tracking-widest uppercase">Sole</dt>
          <dd className="text-ink mt-1">{surface.studs}</dd>
        </div>
      </dl>
    </article>
  );
});
