import { lazy, Suspense } from "react";
import { useAppRoute } from "@/hooks/useAppRoute";
import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import { MODULES } from "@/constants/routes";

const LandingPage = lazy(() =>
  import("@/pages/LandingPage").then((m) => ({ default: m.LandingPage })),
);
const NotFoundPage = lazy(() =>
  import("@/pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage })),
);

export function App() {
  const { module } = useAppRoute();
  useRevealOnScroll();

  return (
    <Suspense fallback={<div className="bg-dark min-h-screen" />}>
      {module === MODULES.notFound ? <NotFoundPage /> : <LandingPage />}
    </Suspense>
  );
}
