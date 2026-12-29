import { UserProgressStateSchema } from "@/lib/schemas/progress";
import {
  calculateRollingSkillLevel,
  getTodayIsoDate,
  updateStreak,
} from "@/lib/engine/mastery";
import {
  createEmptyProgressState,
  makeLessonKey,
  type ProgressRepository,
} from "./progress-repository";
import type { QuestionAttempt, UserProgressState } from "@/types";

const STORAGE_KEY = "ielts-prep-progress-v1";
const CHANGE_EVENT = "ielts-prep-progress-changed";
const MAX_STORED_ATTEMPTS = 1000;

function readFromStorage(): UserProgressState {
  if (typeof window === "undefined") {
    return createEmptyProgressState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyProgressState();
    const parsed = UserProgressStateSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) return createEmptyProgressState();
    return parsed.data;
  } catch {
    return createEmptyProgressState();
  }
}

function writeToStorage(state: UserProgressState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Ignore storage quota errors in private browsing mode
  }
}

export class LocalStorageProgressRepository implements ProgressRepository {
  load(): UserProgressState {
    return readFromStorage();
  }

  recordAttempt(attempt: QuestionAttempt): UserProgressState {
    const prev = readFromStorage();
    const today = getTodayIsoDate();
    const streak = updateStreak(prev.streakDays, prev.lastActiveDate, today);
    const mergedAttempts = [...prev.attempts, attempt].slice(
      -MAX_STORED_ATTEMPTS
    );

    const key = makeLessonKey(attempt.unitSlug, attempt.lessonSlug);
    const existingLesson = prev.lessons[key];
    const skillAttempts = mergedAttempts.filter(
      (a) =>
        a.unitSlug === attempt.unitSlug && a.lessonSlug === attempt.lessonSlug
    );
    const totalAnswered = (existingLesson?.totalAnswered ?? 0) + 1;
    const totalCorrect =
      (existingLesson?.totalCorrect ?? 0) + (attempt.isCorrect ? 1 : 0);
    const accuracy = Math.round((totalCorrect / totalAnswered) * 100);

    const next: UserProgressState = {
      ...prev,
      streakDays: streak.streakDays,
      lastActiveDate: streak.lastActiveDate,
      attempts: mergedAttempts,
      lessons: {
        ...prev.lessons,
        [key]: {
          lessonSlug: attempt.lessonSlug,
          unitSlug: attempt.unitSlug,
          mastery: calculateRollingSkillLevel(skillAttempts),
          bestScore: Math.max(existingLesson?.bestScore ?? 0, accuracy),
          attemptsCount: totalAnswered,
          totalAnswered,
          totalCorrect,
          lastPracticedAt: attempt.answeredAt,
        },
      },
    };

    writeToStorage(next);
    return next;
  }

  reset(): UserProgressState {
    const empty = createEmptyProgressState();
    writeToStorage(empty);
    return empty;
  }

  subscribe(listener: () => void): () => void {
    if (typeof window === "undefined") return () => {};
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) listener();
    };
    window.addEventListener(CHANGE_EVENT, listener);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(CHANGE_EVENT, listener);
      window.removeEventListener("storage", onStorage);
    };
  }
}

export const progressRepository: ProgressRepository =
  new LocalStorageProgressRepository();
