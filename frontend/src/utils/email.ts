import { WAITLIST_EMAIL_MAX_LENGTH } from "@/constants/waitlist";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normaliseEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function isValidEmail(value: string): boolean {
  const email = normaliseEmail(value);
  return email.length <= WAITLIST_EMAIL_MAX_LENGTH && EMAIL_PATTERN.test(email);
}
