import { createSelector } from "@reduxjs/toolkit";
import { WAITLIST_STATUS } from "@/constants/waitlist";
import type { RootState } from "@/store";

const selectWaitlist = (state: RootState) => state.waitlist;

export const selectWaitlistDraft = createSelector(selectWaitlist, (w) => w.draft);
export const selectWaitlistStatus = createSelector(selectWaitlist, (w) => w.status);
export const selectWaitlistJoinedEmail = createSelector(selectWaitlist, (w) => w.joinedEmail);
export const selectHasJoined = createSelector(
  selectWaitlistStatus,
  (status) => status === WAITLIST_STATUS.joined,
);
