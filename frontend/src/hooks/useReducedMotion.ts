import { useMedia } from "./useMedia";

/** True when the OS asks us to tone animation down. */
export function useReducedMotion(): boolean {
  return useMedia("(prefers-reduced-motion: reduce)");
}
