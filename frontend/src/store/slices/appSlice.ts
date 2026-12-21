import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { MODULES } from "@/constants/routes";
import type { RouteState } from "@/types/ui";

const initialState: RouteState = { module: MODULES.landing };

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    hydrateFromRoute(_state, action: PayloadAction<RouteState>) {
      return action.payload;
    },
  },
});

export const { hydrateFromRoute } = appSlice.actions;
export const appReducer = appSlice.reducer;
