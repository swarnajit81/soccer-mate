import { z } from "zod";
import { POSITIONS, SURFACES, FOOT_WIDTHS, PLAY_STYLES } from "../domain.js";

// The API never trusts what the browser sends. This schema is the contract:
// anything that does not match gets a 400 with a clear message.
export const quizSchema = z.object({
  position: z.enum(POSITIONS),
  surface: z.enum(SURFACES),
  footWidth: z.enum(FOOT_WIDTHS).default("standard"),
  playStyle: z.enum(PLAY_STYLES).default("all_round"),
  budgetInr: z.number().int().min(500).max(100_000),
});
export type QuizAnswers = z.infer<typeof quizSchema>;
