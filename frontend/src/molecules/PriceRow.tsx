import { memo } from "react";
import { cn } from "@/utils/cn";
import { formatPrice } from "@/utils/format";
import type { PricePreviewRow } from "@/types/domain";

export interface PriceRowProps {
  row: PricePreviewRow;
}

export const PriceRow = memo(function PriceRow({ row }: PriceRowProps) {
  return (
    <li
      className={cn(
        "border-ink flex items-center justify-between gap-4 border-2 px-4 py-3",
        row.best ? "bg-accent" : "bg-bg-soft",
      )}
    >
      <div>
        <p className="font-extrabold">{row.seller}</p>
        <p className="text-ink-soft text-sm">{row.detail}</p>
      </div>
      <div className="text-right">
        <p className="font-condensed text-2xl font-black">{formatPrice(row.price)}</p>
        {row.best ? (
          <p className="text-xs font-extrabold tracking-widest uppercase">Best price</p>
        ) : null}
      </div>
    </li>
  );
});
