import { SECTION_IDS } from "@/constants/sections";
import type { NavItem } from "@/types/ui";

export const NAV_ITEMS: readonly NavItem[] = [
  { id: SECTION_IDS.howItWorks, label: "How it works" },
  { id: SECTION_IDS.surfaces, label: "Surfaces" },
  { id: SECTION_IDS.positions, label: "Positions" },
  { id: SECTION_IDS.prices, label: "Prices" },
];
