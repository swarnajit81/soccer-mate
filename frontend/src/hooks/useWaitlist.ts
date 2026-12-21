import { useCallback, useEffect, useId, type ChangeEvent, type FormEvent } from "react";
import { STORAGE_KEYS } from "@/constants/storage";
import { WAITLIST_STATUS } from "@/constants/waitlist";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { draftChanged, joined, rejected } from "@/store/slices/waitlistSlice";
import {
  selectWaitlistDraft,
  selectWaitlistJoinedEmail,
  selectWaitlistStatus,
} from "@/store/selectors/waitlistSelectors";
import { isValidEmail, normaliseEmail } from "@/utils/email";
import { readStorage, writeStorage } from "@/utils/storage";

/**
 * Early-access sign-up. Until the backend has a waitlist endpoint (M2) the
 * address is kept in this browser only.
 */
export function useWaitlist() {
  const dispatch = useAppDispatch();
  const draft = useAppSelector(selectWaitlistDraft);
  const status = useAppSelector(selectWaitlistStatus);
  const joinedEmail = useAppSelector(selectWaitlistJoinedEmail);
  const inputId = useId();
  const errorId = useId();

  useEffect(() => {
    const saved = readStorage(STORAGE_KEYS.waitlistEmail);
    if (saved) dispatch(joined(saved));
  }, [dispatch]);

  const onChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => dispatch(draftChanged(e.target.value)),
    [dispatch],
  );

  const onSubmit = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!isValidEmail(draft)) {
        dispatch(rejected());
        return;
      }
      const email = normaliseEmail(draft);
      writeStorage(STORAGE_KEYS.waitlistEmail, email);
      dispatch(joined(email));
    },
    [dispatch, draft],
  );

  return {
    draft,
    joinedEmail,
    isInvalid: status === WAITLIST_STATUS.invalid,
    hasJoined: status === WAITLIST_STATUS.joined,
    inputId,
    errorId,
    onChange,
    onSubmit,
  };
}
