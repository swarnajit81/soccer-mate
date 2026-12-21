import { memo } from "react";
import { ButtonLink } from "@/atoms/ButtonLink";
import { Logo } from "@/atoms/Logo";
import { NavLinks } from "@/molecules/NavLinks";
import { NAV_ITEMS } from "@/data/nav";
import { ROUTE_PATHS } from "@/constants/routes";
import { SECTION_IDS } from "@/constants/sections";

export const SiteHeader = memo(function SiteHeader() {
  return (
    <header className="border-bg bg-dark sticky top-0 z-20 border-b-2">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5"
      >
        <a href={ROUTE_PATHS.landing} aria-label="Soccer Mate home" className="shrink-0">
          <Logo tone="light" />
        </a>
        <NavLinks items={NAV_ITEMS} className="hidden md:flex" />
        <ButtonLink href={`#${SECTION_IDS.waitlist}`} variant="primary" size="sm">
          Early access
        </ButtonLink>
      </nav>
    </header>
  );
});
