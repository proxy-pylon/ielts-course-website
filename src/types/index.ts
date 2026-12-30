import type { z } from "zod";
import type {
  UnitSlugSchema,
  DifficultySchema,
  TfngQuestionSchema,
  McqQuestionSchema,
  ClozeQuestionSchema,
  PunctuationQuestionSchema,
  SentenceCompletionQuestionSchema,
  MatchingHeadingsQuestionSchema,
  ReadingMcqQuestionSchema,
  ListeningGapFillQuestionSchema,
  QuestionSchema,
  LessonSchema,
  UnitMetadataSchema,
} from "@/lib/schemas/content";
import type {
  MasteryLevelSchema,
  QuestionAttemptSchema,
  LessonProgressSchema,
  UserProgressStateSchema,
} from "@/lib/schemas/progress";

export type UnitSlug = z.infer<typeof UnitSlugSchema>;
export type Difficulty = z.infer<typeof DifficultySchema>;
export type TfngQuestion = z.infer<typeof TfngQuestionSchema>;
export type McqQuestion = z.infer<typeof McqQuestionSchema>;
export type ClozeQuestion = z.infer<typeof ClozeQuestionSchema>;
export type PunctuationQuestion = z.infer<typeof PunctuationQuestionSchema>;
export type SentenceCompletionQuestion = z.infer<
  typeof SentenceCompletionQuestionSchema
>;
export type MatchingHeadingsQuestion = z.infer<
  typeof MatchingHeadingsQuestionSchema
>;
export type ReadingMcqQuestion = z.infer<typeof ReadingMcqQuestionSchema>;
export type ListeningGapFillQuestion = z.infer<
  typeof ListeningGapFillQuestionSchema
>;
export type Question = z.infer<typeof QuestionSchema>;
export type Lesson = z.infer<typeof LessonSchema>;
export type UnitMetadata = z.infer<typeof UnitMetadataSchema>;

export type MasteryLevel = z.infer<typeof MasteryLevelSchema>;
export type QuestionAttempt = z.infer<typeof QuestionAttemptSchema>;
export type LessonProgress = z.infer<typeof LessonProgressSchema>;
export type UserProgressState = z.infer<typeof UserProgressStateSchema>;
