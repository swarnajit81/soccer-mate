import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { hydrateFromRoute } from "@/store/slices/appSlice";
import { selectModule } from "@/store/selectors/appSelectors";
import { parsePath } from "@/utils/routing";
import type { Module } from "@/types/ui";

/** Keeps the app module in sync with window.location (load + back/forward). */
export function useAppRoute(): { module: Module } {
  const dispatch = useAppDispatch();
  const module = useAppSelector(selectModule);

  useEffect(() => {
    const sync = () => dispatch(hydrateFromRoute(parsePath(window.location.pathname)));
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [dispatch]);

  return { module };
}
