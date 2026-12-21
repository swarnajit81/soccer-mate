import { useEffect } from "react";
import { useReducedMotion } from "./useReducedMotion";

const ROOT_CLASS = "sm-js";
const SELECTOR = "[data-reveal]:not([data-in])";
const ROOT_MARGIN = "0px 0px -40px 0px";

function flipAll(): void {
  document.querySelectorAll("[data-reveal]").forEach((el) => el.setAttribute("data-in", ""));
}

/**
 * Mount once at the app root. Adds `sm-js` to <html> so the reveal CSS applies,
 * then flips `data-in` on `[data-reveal]` elements as they scroll into view.
 * Under reduced motion or without IntersectionObserver everything shows at once.
 */
export function useRevealOnScroll(): void {
  const reduced = useReducedMotion();
  useEffect(() => {
    const htmlRoot = document.documentElement;
    htmlRoot.classList.add(ROOT_CLASS);

    if (reduced || typeof IntersectionObserver === "undefined") {
      flipAll();
      const mo = new MutationObserver(flipAll);
      mo.observe(document.body, { childList: true, subtree: true });
      return () => {
        mo.disconnect();
        htmlRoot.classList.remove(ROOT_CLASS);
      };
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.setAttribute("data-in", "");
          io.unobserve(e.target);
        });
      },
      { threshold: 0.01, rootMargin: ROOT_MARGIN },
    );
    const observeAll = () => document.querySelectorAll(SELECTOR).forEach((el) => io.observe(el));
    observeAll();
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      htmlRoot.classList.remove(ROOT_CLASS);
    };
  }, [reduced]);
}
