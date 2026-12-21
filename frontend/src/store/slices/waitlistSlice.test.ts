import { describe, expect, it } from "vitest";
import {
  draftChanged,
  initialWaitlistState,
  joined,
  rejected,
  waitlistReducer,
} from "./waitlistSlice";

describe("waitlistSlice", () => {
  it("stores the draft", () => {
    const state = waitlistReducer(initialWaitlistState, draftChanged("a@b.co"));
    expect(state.draft).toBe("a@b.co");
  });

  it("clears the invalid flag when the user types again", () => {
    const invalid = waitlistReducer(initialWaitlistState, rejected());
    expect(invalid.status).toBe("invalid");
    expect(waitlistReducer(invalid, draftChanged("x")).status).toBe("idle");
  });

  it("records the joined email and clears the draft", () => {
    const state = waitlistReducer({ ...initialWaitlistState, draft: "a@b.co" }, joined("a@b.co"));
    expect(state).toEqual({ draft: "", status: "joined", joinedEmail: "a@b.co" });
  });
});
