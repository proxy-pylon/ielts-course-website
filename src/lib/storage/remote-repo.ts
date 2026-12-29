import { masteryToPoints } from "@/lib/engine/mastery";
import type { UserProgressState } from "@/types";

/**
 * Phase 2 helper: merges guest localStorage progress into a signed-in user's
 * remote progress state so learners never lose practice history on sign-up.
 */
export function mergeGuestProgress(
  local: UserProgressState,
  remote: UserProgressState
): UserProgressState {
  const mergedLessons = { ...remote.lessons };

  for (const [key, localLesson] of Object.entries(local.lessons)) {
    const remoteLesson = mergedLessons[key];
    if (!remoteLesson) {
      mergedLessons[key] = localLesson;
      continue;
    }
    const bestMastery =
      masteryToPoints(localLesson.mastery) >=
      masteryToPoints(remoteLesson.mastery)
        ? localLesson.mastery
        : remoteLesson.mastery;

    mergedLessons[key] = {
      ...remoteLesson,
      mastery: bestMastery,
      bestScore: Math.max(localLesson.bestScore, remoteLesson.bestScore),
      attemptsCount: Math.max(
        localLesson.attemptsCount,
        remoteLesson.attemptsCount
      ),
      totalAnswered: Math.max(
        localLesson.totalAnswered,
        remoteLesson.totalAnswered
      ),
      totalCorrect: Math.max(
        localLesson.totalCorrect,
        remoteLesson.totalCorrect
      ),
      lastPracticedAt:
        (localLesson.lastPracticedAt ?? "") >
        (remoteLesson.lastPracticedAt ?? "")
          ? localLesson.lastPracticedAt
          : remoteLesson.lastPracticedAt,
    };
  }

  const seenAttemptKeys = new Set(
    remote.attempts.map((a) => `${a.questionId}|${a.answeredAt}`)
  );
  const combinedAttempts = [...remote.attempts];
  for (const attempt of local.attempts) {
    const dedupeKey = `${attempt.questionId}|${attempt.answeredAt}`;
    if (!seenAttemptKeys.has(dedupeKey)) {
      combinedAttempts.push(attempt);
    }
  }

  return {
    version: 1,
    userId: remote.userId,
    lessons: mergedLessons,
    attempts: combinedAttempts
      .sort((a, b) => (a.answeredAt < b.answeredAt ? -1 : 1))
      .slice(-1000),
    streakDays: Math.max(local.streakDays, remote.streakDays),
    lastActiveDate:
      (local.lastActiveDate ?? "") > (remote.lastActiveDate ?? "")
        ? local.lastActiveDate
        : remote.lastActiveDate,
  };
}
