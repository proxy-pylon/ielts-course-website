import type { Question, QuestionAttempt, UnitSlug } from "@/types";

export interface PracticeItem {
  question: Question;
  unitSlug: UnitSlug;
  lessonSlug: string;
}

/**
 * Endless adaptive question selector:
 * 1. Avoids repeating the most recently seen questions in the current session.
 * 2. Prioritizes unseen questions first.
 * 3. Next prioritizes questions previously answered incorrectly (spaced reinforcement).
 * 4. Otherwise picks the least-recently-seen question with slight randomness so practice feels fresh and endless.
 */
export function pickNextEndlessItem(
  pool: PracticeItem[],
  attempts: QuestionAttempt[],
  recentIdsInSession: string[],
  rng: () => number = Math.random
): PracticeItem | null {
  if (pool.length === 0) return null;
  if (pool.length === 1) return pool[0];

  // Exclude the last few seen items in this session so consecutive repeats never happen
  const cooldownCount = Math.min(Math.floor(pool.length / 2), 4);
  const cooldownSet = new Set(recentIdsInSession.slice(-cooldownCount));
  const candidates = pool.filter((item) => !cooldownSet.has(item.question.id));
  const eligible = candidates.length > 0 ? candidates : pool;

  // Build latest attempt lookup
  const latestById = new Map<string, QuestionAttempt>();
  for (const attempt of attempts) {
    const existing = latestById.get(attempt.questionId);
    if (!existing || attempt.answeredAt >= existing.answeredAt) {
      latestById.set(attempt.questionId, attempt);
    }
  }

  const unseen: PracticeItem[] = [];
  const missed: PracticeItem[] = [];
  const answeredCorrectly: PracticeItem[] = [];

  for (const item of eligible) {
    const latest = latestById.get(item.question.id);
    if (!latest) {
      unseen.push(item);
    } else if (!latest.isCorrect) {
      missed.push(item);
    } else {
      answeredCorrectly.push(item);
    }
  }

  const pickRandom = (list: PracticeItem[]) =>
    list[Math.floor(rng() * list.length)];

  // 70% chance to prefer unseen when available; otherwise mix in missed items for spaced review
  if (unseen.length > 0 && (missed.length === 0 || rng() < 0.75)) {
    return pickRandom(unseen);
  }
  if (missed.length > 0) {
    return pickRandom(missed);
  }
  return pickRandom(answeredCorrectly.length > 0 ? answeredCorrectly : eligible);
}
