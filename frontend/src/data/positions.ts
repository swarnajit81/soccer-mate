import type { PositionGuide } from "@/types/domain";

export const POSITIONS: readonly PositionGuide[] = [
  {
    position: "goalkeeper",
    label: "Goalkeeper",
    shortLabel: "GK",
    priorities: ["Grip when you push off", "Protection", "A stable base"],
  },
  {
    position: "defender",
    label: "Defender",
    shortLabel: "DEF",
    priorities: ["Durability", "Protection in tackles", "Secure lockdown"],
  },
  {
    position: "midfielder",
    label: "Midfielder",
    shortLabel: "MID",
    priorities: ["Touch and control", "Comfort for 90 minutes", "All-round traction"],
  },
  {
    position: "winger",
    label: "Winger",
    shortLabel: "WING",
    priorities: ["Low weight", "Speed off the mark", "Traction for sharp cuts"],
  },
  {
    position: "striker",
    label: "Striker",
    shortLabel: "ST",
    priorities: ["Clean strike zone", "Touch in tight spaces", "Power"],
  },
];
