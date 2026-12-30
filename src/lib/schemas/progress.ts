import { z } from "zod";
import { NormalizedUnitSlugSchema } from "./content";

export const MasteryLevelSchema = z.enum([
  "not-started",
  "attempted",
  "familiar",
  "proficient",
  "mastered",
]);

export const QuestionAttemptSchema = z.object({
  questionId: z.string().min(1),
  lessonSlug: z.string().min(1),
  unitSlug: NormalizedUnitSlugSchema,
  isCorrect: z.boolean(),
  usedHint: z.boolean(),
  answeredAt: z.string().min(1),
});

export const LessonProgressSchema = z.object({
  lessonSlug: z.string().min(1),
  unitSlug: NormalizedUnitSlugSchema,
  mastery: MasteryLevelSchema,
  bestScore: z.number().min(0).max(100).default(0),
  attemptsCount: z.number().int().nonnegative().default(0),
  totalAnswered: z.number().int().nonnegative().default(0),
  totalCorrect: z.number().int().nonnegative().default(0),
  lastPracticedAt: z.string().nullable(),
});

export const UserProgressStateSchema = z.object({
  version: z.literal(1),
  userId: z.string().nullable(),
  lessons: z.record(z.string(), LessonProgressSchema),
  attempts: z.array(QuestionAttemptSchema),
  streakDays: z.number().int().nonnegative(),
  lastActiveDate: z.string().nullable(),
});
