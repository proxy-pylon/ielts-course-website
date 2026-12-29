import type {
  QuestionAttempt,
  UnitSlug,
  UserProgressState,
} from "@/types";

export interface ProgressRepository {
  load(): UserProgressState;
  recordAttempt(attempt: QuestionAttempt): UserProgressState;
  reset(): UserProgressState;
  subscribe(listener: () => void): () => void;
}

export function createEmptyProgressState(
  userId: string | null = null
): UserProgressState {
  return {
    version: 1,
    userId,
    lessons: {},
    attempts: [],
    streakDays: 0,
    lastActiveDate: null,
  };
}

export function makeLessonKey(unitSlug: UnitSlug, lessonSlug: string): string {
  return `${unitSlug}/${lessonSlug}`;
}
