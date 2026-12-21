import { MODULES, ROUTE_PATHS } from "@/constants/routes";
import type { RouteState } from "@/types/ui";

export function parsePath(pathname: string): RouteState {
  const clean = pathname.replace(/\/+$/, "") || ROUTE_PATHS.landing;
  if (clean === ROUTE_PATHS.landing) return { module: MODULES.landing };
  return { module: MODULES.notFound };
}
