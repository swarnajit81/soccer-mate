import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { WAITLIST_STATUS } from "@/constants/waitlist";
import type { WaitlistStatus } from "@/types/ui";

export interface WaitlistState {
  draft: string;
  status: WaitlistStatus;
  joinedEmail: string | null;
}

export const initialWaitlistState: WaitlistState = {
  draft: "",
  status: WAITLIST_STATUS.idle,
  joinedEmail: null,
};

const waitlistSlice = createSlice({
  name: "waitlist",
  initialState: initialWaitlistState,
  reducers: {
    draftChanged(state, action: PayloadAction<string>) {
      state.draft = action.payload;
      if (state.status === WAITLIST_STATUS.invalid) state.status = WAITLIST_STATUS.idle;
    },
    rejected(state) {
      state.status = WAITLIST_STATUS.invalid;
    },
    joined(state, action: PayloadAction<string>) {
      state.status = WAITLIST_STATUS.joined;
      state.joinedEmail = action.payload;
      state.draft = "";
    },
  },
});

export const { draftChanged, rejected, joined } = waitlistSlice.actions;
export const waitlistReducer = waitlistSlice.reducer;
