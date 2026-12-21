import { memo } from "react";
import { cn } from "@/utils/cn";
import type { Soleplate } from "@/types/domain";

export interface SoleplateBadgeProps {
  soleplate: Soleplate;
  className?: string;
}

export const SoleplateBadge = memo(function SoleplateBadge({
  soleplate,
  className,
}: SoleplateBadgeProps) {
  return (
    <span
      className={cn(
        "border-ink bg-accent text-ink font-condensed inline-flex h-12 min-w-12 items-center justify-center border-2 px-2 text-2xl font-black",
        className,
      )}
    >
      {soleplate}
    </span>
  );
});
