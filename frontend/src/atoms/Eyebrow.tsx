import { memo, type ReactNode } from "react";
import { cn } from "@/utils/cn";

export interface EyebrowProps {
  children: ReactNode;
  tone?: "ink" | "accent" | "pitch";
  className?: string;
}

const tones = {
  ink: "text-ink-soft",
  accent: "text-accent",
  pitch: "text-pitch",
} as const;

export const Eyebrow = memo(function Eyebrow({ children, tone = "ink", className }: EyebrowProps) {
  return (
    <p className={cn("text-xs font-extrabold tracking-[0.18em] uppercase", tones[tone], className)}>
      {children}
    </p>
  );
});
