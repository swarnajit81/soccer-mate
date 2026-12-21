import { memo } from "react";
import { Logo } from "@/atoms/Logo";
import { NavLinks } from "@/molecules/NavLinks";
import { NAV_ITEMS } from "@/data/nav";

export const SiteFooter = memo(function SiteFooter() {
  return (
    <footer className="border-bg bg-dark border-t-2 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between">
        <Logo tone="light" />
        <nav aria-label="Footer">
          <NavLinks items={NAV_ITEMS} className="flex-wrap gap-x-6 gap-y-2" />
        </nav>
        <p className="text-mute text-sm">Made for players, in Kolkata.</p>
      </div>
    </footer>
  );
});
