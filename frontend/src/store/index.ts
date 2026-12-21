import { configureStore } from "@reduxjs/toolkit";
import { appReducer } from "@/store/slices/appSlice";
import { waitlistReducer } from "@/store/slices/waitlistSlice";

export const createAppStore = () =>
  configureStore({
    reducer: {
      app: appReducer,
      waitlist: waitlistReducer,
    },
  });

export const store = createAppStore();

export type AppStore = ReturnType<typeof createAppStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
