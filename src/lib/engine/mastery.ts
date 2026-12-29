import type {
  MasteryLevel,
  QuestionAttempt,
  UnitSlug,
} from "@/types";

const MASTERY_RANK: Record<MasteryLevel, number> = {
  "not-started": 0,
  attempted: 1,
  familiar: 2,
  proficient: 3,
  mastered: 4,
};

export function masteryToPoints(level: MasteryLevel): number {
  return MASTERY_RANK[level];
}

/**
 * Computes skill level from recent rolling accuracy (no fixed-length quiz required).
 */
export function calculateRollingSkillLevel(
  attemptsForSkill: QuestionAttempt[]
): MasteryLevel {
  if (attemptsForSkill.length === 0) return "not-started";

  const recent = attemptsForSkill.slice(-10);
  const accuracy =
    (recent.filter((a) => a.isCorrect).length / recent.length) * 100;

  if (recent.length >= 6 && accuracy >= 90) return "mastered";
  if (recent.length >= 4 && accuracy >= 75) return "proficient";
  if (recent.length >= 2 && accuracy >= 50) return "familiar";
  return "attempted";
}

export function getMasteryMeta(level: MasteryLevel): {
  label: string;
  pips: number;
  badgeClass: string;
  barClass: string;
} {
  switch (level) {
    case "mastered":
      return {
        label: "Strong",
        pips: 4,
        badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-200",
        barClass: "bg-indigo-600",
      };
    case "proficient":
      return {
        label: "Proficient",
        pips: 3,
        badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
        barClass: "bg-emerald-600",
      };
    case "familiar":
      return {
        label: "Building",
        pips: 2,
        badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
        barClass: "bg-amber-500",
      };
    case "attempted":
      return {
        label: "Practicing",
        pips: 1,
        badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
        barClass: "bg-slate-400",
      };
    case "not-started":
      return {
        label: "New",
        pips: 0,
        badgeClass: "bg-white text-slate-500 border-slate-200",
        barClass: "bg-slate-200",
      };
  }
}

export function getAccuracyPercent(attempts: QuestionAttempt[]): number | null {
  if (attempts.length === 0) return null;
  const correct = attempts.filter((a) => a.isCorrect).length;
  return Math.round((correct / attempts.length) * 100);
}

export function getUnitStats(
  unitSlug: UnitSlug,
  attempts: QuestionAttempt[]
): { answered: number; accuracy: number | null } {
  const unitAttempts = attempts.filter((a) => a.unitSlug === unitSlug);
  return {
    answered: unitAttempts.length,
    accuracy: getAccuracyPercent(unitAttempts),
  };
}

export function getRecentLessonAccuracy(
  unitSlug: UnitSlug,
  lessonSlug: string,
  attempts: QuestionAttempt[],
  windowSize = 10
): { count: number; correct: number; percent: number } | null {
  const skillAttempts = attempts.filter(
    (a) => a.unitSlug === unitSlug && a.lessonSlug === lessonSlug
  );
  if (skillAttempts.length === 0) return null;

  const recent = skillAttempts.slice(-windowSize);
  const correct = recent.filter((a) => a.isCorrect).length;
  return {
    count: recent.length,
    correct,
    percent: Math.round((correct / recent.length) * 100),
  };
}

export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function updateStreak(
  prevStreak: number,
  lastActiveDate: string | null,
  todayIsoDate: string
): { streakDays: number; lastActiveDate: string } {
  if (!lastActiveDate) {
    return { streakDays: 1, lastActiveDate: todayIsoDate };
  }
  if (lastActiveDate === todayIsoDate) {
    return { streakDays: Math.max(prevStreak, 1), lastActiveDate: todayIsoDate };
  }

  const prev = new Date(`${lastActiveDate}T00:00:00Z`);
  const curr = new Date(`${todayIsoDate}T00:00:00Z`);
  const diffDays = Math.round(
    (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffDays === 1) {
    return { streakDays: prevStreak + 1, lastActiveDate: todayIsoDate };
  }
  return { streakDays: 1, lastActiveDate: todayIsoDate };
}

/**
 * Returns question IDs whose most recent attempt was incorrect, ordered newest first.
 */
export function getMissedQuestionIds(attempts: QuestionAttempt[]): string[] {
  const latestByQuestion = new Map<string, QuestionAttempt>();
  for (const attempt of attempts) {
    const existing = latestByQuestion.get(attempt.questionId);
    if (!existing || attempt.answeredAt >= existing.answeredAt) {
      latestByQuestion.set(attempt.questionId, attempt);
    }
  }
  return Array.from(latestByQuestion.values())
    .filter((a) => !a.isCorrect)
    .sort((a, b) => (a.answeredAt < b.answeredAt ? 1 : -1))
    .map((a) => a.questionId);
}
