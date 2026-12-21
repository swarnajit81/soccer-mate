import type { ButtonSize, ButtonVariant } from "@/types/ui";

export const BUTTON_BASE =
  "inline-flex items-center justify-center gap-2 border-2 border-ink font-extrabold tracking-tight cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:cursor-not-allowed disabled:opacity-45";

export const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-xs uppercase tracking-widest",
  md: "h-11 px-4 text-sm",
  lg: "h-14 px-6 text-base",
};

export const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-accent text-ink hover:bg-accent-soft",
  secondary: "bg-transparent text-ink hover:bg-surface",
  inverse: "bg-transparent text-bg border-bg hover:bg-dark-3",
  dark: "bg-ink text-bg hover:bg-dark-3",
};
