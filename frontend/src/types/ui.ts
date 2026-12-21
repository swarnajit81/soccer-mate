import type { MODULES } from "@/constants/routes";
import type { WAITLIST_STATUS } from "@/constants/waitlist";

export type Module = (typeof MODULES)[keyof typeof MODULES];

export interface RouteState {
  module: Module;
}

export type WaitlistStatus = (typeof WAITLIST_STATUS)[keyof typeof WAITLIST_STATUS];

export interface NavItem {
  id: string;
  label: string;
}

export type ButtonVariant = "primary" | "secondary" | "inverse" | "dark";
export type ButtonSize = "sm" | "md" | "lg";
