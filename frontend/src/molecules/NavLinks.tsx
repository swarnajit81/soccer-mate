import { memo } from "react";
import { cn } from "@/utils/cn";
import type { NavItem } from "@/types/ui";

export interface NavLinksProps {
  items: readonly NavItem[];
  className?: string;
}

export const NavLinks = memo(function NavLinks({ items, className }: NavLinksProps) {
  return (
    <ul className={cn("flex items-center gap-6", className)}>
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className="text-bg hover:text-accent focus-visible:ring-accent text-sm font-bold focus-visible:ring-2 focus-visible:outline-none"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
});
