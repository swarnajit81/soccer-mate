import { memo, type ReactNode } from "react";
import { Eyebrow } from "@/atoms/Eyebrow";
import { cn } from "@/utils/cn";

export interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}

export const SectionHeading = memo(function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  className,
}: SectionHeadingProps) {
  const onDark = tone === "dark";
  return (
    <div className={cn("max-w-2xl", className)}>
      <Eyebrow tone={onDark ? "accent" : "pitch"}>{eyebrow}</Eyebrow>
      <h2
        className={cn(
          "font-condensed mt-3 text-4xl leading-[0.95] font-black tracking-tight uppercase sm:text-5xl",
          onDark ? "text-bg" : "text-ink",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p className={cn("mt-4 text-lg", onDark ? "text-line" : "text-ink-soft")}>{intro}</p>
      ) : null}
    </div>
  );
});
