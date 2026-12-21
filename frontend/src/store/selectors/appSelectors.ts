import type { RootState } from "@/store";

export const selectModule = (state: RootState) => state.app.module;
