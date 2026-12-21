import { memo } from "react";
import { cn } from "@/utils/cn";

export interface LogoProps {
  tone?: "light" | "dark";
  className?: string;
}

/** Wordmark: a boot-sole mark plus the name. */
export const Logo = memo(function Logo({ tone = "dark", className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-8 w-8">
        <rect width="32" height="32" className={tone === "light" ? "fill-dark-3" : "fill-ink"} />
        <path d="M6 21h14l6-6v6H6z" className="fill-accent" />
        <circle cx="9" cy="24" r="1.6" className="fill-accent" />
        <circle cx="14" cy="24" r="1.6" className="fill-accent" />
        <circle cx="19" cy="24" r="1.6" className="fill-accent" />
      </svg>
      <span
        className={cn(
          "font-condensed text-xl font-black tracking-tight uppercase",
          tone === "light" ? "text-bg" : "text-ink",
        )}
      >
        Soccer Mate
      </span>
    </span>
  );
});
