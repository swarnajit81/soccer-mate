import { memo } from "react";
import { cn } from "@/utils/cn";
import type { PitchMarker } from "@/types/domain";

export interface PitchDiagramProps {
  markers: readonly PitchMarker[];
  stripes: number;
  className?: string;
}

const W = 300;
const H = 420;
const LINE = "fill-none stroke-pitch-line stroke-[2]";

export const PitchDiagram = memo(function PitchDiagram({
  markers,
  stripes,
  className,
}: PitchDiagramProps) {
  const stripeH = H / stripes;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="A pitch with player positions. The left winger is highlighted."
      className={cn("border-ink block h-auto w-full border-2", className)}
    >
      {Array.from({ length: stripes }, (_, i) => (
        <rect
          key={i}
          x={0}
          y={i * stripeH}
          width={W}
          height={stripeH}
          className={i % 2 ? "fill-pitch-2" : "fill-pitch"}
        />
      ))}
      <rect x={14} y={14} width={W - 28} height={H - 28} className={LINE} />
      <line x1={14} y1={H / 2} x2={W - 14} y2={H / 2} className={LINE} />
      <circle cx={W / 2} cy={H / 2} r={42} className={LINE} />
      <rect x={80} y={14} width={140} height={60} className={LINE} />
      <rect x={80} y={H - 74} width={140} height={60} className={LINE} />
      <rect x={120} y={14} width={60} height={22} className={LINE} />
      <rect x={120} y={H - 36} width={60} height={22} className={LINE} />
      {markers.map((m) => (
        <g key={m.id} transform={`translate(${m.x} ${m.y})`}>
          <rect
            x={-22}
            y={-13}
            width={44}
            height={26}
            className={cn("stroke-ink stroke-2", m.active ? "fill-accent" : "fill-bg")}
          />
          <text
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-ink text-[11px] font-black tracking-wider"
          >
            {m.label}
          </text>
        </g>
      ))}
    </svg>
  );
});
