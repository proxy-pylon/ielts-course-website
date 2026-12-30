import { describe, expect, it } from "vitest";
import {
  checkAnswer,
  formatPunctuatedSentence,
  getCorrectAnswerDisplay,
  getEvidenceSegments,
} from "@/lib/engine/grade";
import {
  calculateRollingSkillLevel,
  getMissedQuestionIds,
  getRecentLessonAccuracy,
  getUnitStats,
  updateStreak,
} from "@/lib/engine/mastery";
import { pickNextEndlessItem, type PracticeItem } from "@/lib/engine/selector";
import { mergeGuestProgress } from "@/lib/storage/remote-repo";
import { buildLessonsMapFromAttempts } from "@/lib/storage/supabase-repo";
import { generateGoogleNoncePair } from "@/lib/auth/google-nonce";
import { isAdminEmail } from "@/lib/auth/admin";
import {
  parseManagedQuestionRows,
  parseQuestionRows,
  toQuestionRow,
  validateBulkImportJson,
} from "@/lib/questions-codec";
import {
  extractSentenceAtOffset,
  highlightWordInSentence,
  tokenizeText,
} from "@/lib/vocab/mining";
import {
  applyVocabRating,
  pickNextVocabCard,
} from "@/lib/vocab/scheduler";
import { getAllLessons } from "@/lib/content-loader";
import type { QuestionAttempt, UserProgressState } from "@/types";

describe("grading engine", () => {
  const allQuestions = getAllLessons().flatMap((l) => l.questions);

  it("grades TFNG, MCQ, Cloze, and Punctuation questions accurately", () => {
    const tfng = allQuestions.find((q) => q.type === "tfng")!;
    expect(checkAnswer(tfng, tfng.answer)).toBe(true);
    expect(checkAnswer(tfng, tfng.answer.toLowerCase())).toBe(true);
    expect(checkAnswer(tfng, "INVALID")).toBe(false);

    const mcq = allQuestions.find((q) => q.type === "mcq")!;
    expect(checkAnswer(mcq, mcq.answerId)).toBe(true);
    expect(checkAnswer(mcq, "wrong-choice")).toBe(false);

    const cloze = allQuestions.find((q) => q.type === "cloze")!;
    expect(checkAnswer(cloze, cloze.answer)).toBe(true);
    expect(checkAnswer(cloze, "incorrect")).toBe(false);

    const punc = allQuestions.find((q) => q.type === "punctuation")!;
    expect(checkAnswer(punc, punc.answer)).toBe(true);
    expect(checkAnswer(punc, "???")).toBe(false);

    const sc = allQuestions.find((q) => q.type === "sentence-completion")!;
    expect(checkAnswer(sc, sc.acceptedAnswers[0])).toBe(true);
    expect(checkAnswer(sc, `  ${sc.acceptedAnswers[0].toUpperCase()}. `)).toBe(
      true
    );
    expect(checkAnswer(sc, "")).toBe(false);
    expect(checkAnswer(sc, "wrong-word")).toBe(false);

    const mh = allQuestions.find((q) => q.type === "matching-headings")!;
    expect(checkAnswer(mh, mh.answerId)).toBe(true);
    expect(checkAnswer(mh, "ix")).toBe(false);

    const rmcq = allQuestions.find((q) => q.type === "reading-mcq")!;
    expect(checkAnswer(rmcq, rmcq.answerId)).toBe(true);
    expect(checkAnswer(rmcq, "wrong")).toBe(false);
    expect(getCorrectAnswerDisplay(rmcq)).toMatch(/^[A-D]\. /);

    const lgf = allQuestions.find((q) => q.type === "listening-gapfill")!;
    expect(checkAnswer(lgf, lgf.acceptedAnswers[0])).toBe(true);
    expect(checkAnswer(lgf, lgf.acceptedAnswers[0].toLowerCase())).toBe(true);
    expect(checkAnswer(lgf, "")).toBe(false);
    expect(checkAnswer(lgf, "misspelled")).toBe(false);
  });

  it("splits passage into highlighted evidence segments", () => {
    const segments = getEvidenceSegments(
      "Alpha beta gamma delta.",
      "beta gamma"
    );
    expect(segments).toEqual([
      { text: "Alpha ", highlighted: false },
      { text: "beta gamma", highlighted: true },
      { text: " delta.", highlighted: false },
    ]);
  });

  it("formats punctuated sentences cleanly", () => {
    expect(formatPunctuatedSentence("Hello", ",", "world.")).toBe(
      "Hello, world."
    );
    expect(formatPunctuatedSentence("Subject", "", "verb.")).toBe(
      "Subject verb."
    );
    expect(formatPunctuatedSentence("First", "—", "second.")).toBe(
      "First — second."
    );
  });
});

describe("endless selector & progress stats", () => {
  const makeAttempt = (
    questionId: string,
    isCorrect: boolean,
    answeredAt = "2026-12-29T10:00:00Z"
  ): QuestionAttempt => ({
    questionId,
    lessonSlug: "clauses-and-agreement",
    unitSlug: "grammar",
    isCorrect,
    usedHint: false,
    answeredAt,
  });

  it("computes rolling skill level from recent attempts", () => {
    expect(calculateRollingSkillLevel([])).toBe("not-started");
    expect(calculateRollingSkillLevel([makeAttempt("q1", false)])).toBe(
      "attempted"
    );
    expect(
      calculateRollingSkillLevel([
        makeAttempt("q1", true),
        makeAttempt("q2", false),
      ])
    ).toBe("familiar");
    expect(
      calculateRollingSkillLevel([
        makeAttempt("q1", true),
        makeAttempt("q2", true),
        makeAttempt("q3", true),
        makeAttempt("q4", false),
      ])
    ).toBe("proficient");
    expect(
      calculateRollingSkillLevel([
        makeAttempt("q1", true),
        makeAttempt("q2", true),
        makeAttempt("q3", true),
        makeAttempt("q4", true),
        makeAttempt("q5", true),
        makeAttempt("q6", true),
      ])
    ).toBe("mastered");
  });

  it("computes unit answered count and accuracy", () => {
    const stats = getUnitStats("grammar", [
      makeAttempt("q1", true),
      makeAttempt("q2", true),
      makeAttempt("q3", false),
    ]);
    expect(stats).toEqual({ answered: 3, accuracy: 67 });
  });

  it("computes accuracy over the most recent 10 answers for a lesson", () => {
    expect(
      getRecentLessonAccuracy("grammar", "clauses-and-agreement", [])
    ).toBeNull();

    // 2 older misses followed by 10 correct answers → rolling last-10 accuracy is 100% (10/10)
    const attempts: QuestionAttempt[] = [
      makeAttempt("q1", false),
      makeAttempt("q2", false),
      ...Array.from({ length: 10 }, (_, i) => makeAttempt(`q${i + 3}`, true)),
    ];
    expect(
      getRecentLessonAccuracy("grammar", "clauses-and-agreement", attempts)
    ).toEqual({ count: 10, correct: 10, percent: 100 });
  });

  it("endless selector prioritizes unseen items and avoids recent repeats", () => {
    const grammarLesson = getAllLessons().find((l) => l.unitSlug === "grammar")!;
    const pool: PracticeItem[] = grammarLesson.questions.map((question) => ({
      question,
      unitSlug: grammarLesson.unitSlug,
      lessonSlug: grammarLesson.slug,
    }));

    const attempts: QuestionAttempt[] = pool
      .slice(0, pool.length - 1)
      .map((item) => makeAttempt(item.question.id, true));
    const lastUnseenId = pool[pool.length - 1].question.id;

    const picked = pickNextEndlessItem(
      pool,
      attempts,
      [pool[0].question.id],
      () => 0.1
    );
    expect(picked?.question.id).toBe(lastUnseenId);

    // Never repeats immediately when pool has multiple items
    const nextAfter = pickNextEndlessItem(
      pool,
      pool.map((i) => makeAttempt(i.question.id, true)),
      [lastUnseenId],
      () => 0.2
    );
    expect(nextAfter).not.toBeNull();
    expect(nextAfter?.question.id).not.toBe(lastUnseenId);
  });

  it("tracks consecutive daily streaks accurately", () => {
    expect(updateStreak(0, null, "2026-12-29")).toEqual({
      streakDays: 1,
      lastActiveDate: "2026-12-29",
    });
    expect(updateStreak(3, "2026-12-28", "2026-12-29")).toEqual({
      streakDays: 4,
      lastActiveDate: "2026-12-29",
    });
    expect(updateStreak(3, "2026-12-29", "2026-12-29")).toEqual({
      streakDays: 3,
      lastActiveDate: "2026-12-29",
    });
    expect(updateStreak(5, "2026-12-20", "2026-12-29")).toEqual({
      streakDays: 1,
      lastActiveDate: "2026-12-29",
    });
  });

  it("removes questions from missed list once answered correctly later", () => {
    const missed = getMissedQuestionIds([
      makeAttempt("q1", false, "2026-12-29T10:00:00Z"),
      makeAttempt("q2", false, "2026-12-29T10:01:00Z"),
      makeAttempt("q1", true, "2026-12-29T10:05:00Z"),
    ]);
    expect(missed).toEqual(["q2"]);
  });

  it("merges guest localStorage progress into a remote account state", () => {
    const local: UserProgressState = {
      version: 1,
      userId: null,
      lessons: {
        "grammar/clauses-and-agreement": {
          lessonSlug: "clauses-and-agreement",
          unitSlug: "grammar",
          mastery: "mastered",
          bestScore: 100,
          attemptsCount: 6,
          totalAnswered: 6,
          totalCorrect: 6,
          lastPracticedAt: "2026-12-29T12:00:00Z",
        },
      },
      attempts: [],
      streakDays: 4,
      lastActiveDate: "2026-12-29",
    };
    const remote: UserProgressState = {
      version: 1,
      userId: "user-123",
      lessons: {
        "grammar/clauses-and-agreement": {
          lessonSlug: "clauses-and-agreement",
          unitSlug: "grammar",
          mastery: "familiar",
          bestScore: 70,
          attemptsCount: 2,
          totalAnswered: 2,
          totalCorrect: 1,
          lastPracticedAt: "2026-12-28T12:00:00Z",
        },
      },
      attempts: [],
      streakDays: 2,
      lastActiveDate: "2026-12-28",
    };

    const merged = mergeGuestProgress(local, remote);
    expect(merged.userId).toBe("user-123");
    expect(merged.lessons["grammar/clauses-and-agreement"].mastery).toBe(
      "mastered"
    );
    expect(merged.lessons["grammar/clauses-and-agreement"].totalAnswered).toBe(
      6
    );
    expect(merged.streakDays).toBe(4);
  });

  it("reconstructs per-lesson progress cleanly from remote attempt rows", () => {
    const lessonsMap = buildLessonsMapFromAttempts([
      makeAttempt("q1", true, "2026-12-29T10:00:00Z"),
      makeAttempt("q2", false, "2026-12-29T10:01:00Z"),
      makeAttempt("q3", true, "2026-12-29T10:02:00Z"),
      makeAttempt("q4", true, "2026-12-29T10:03:00Z"),
    ]);
    const entry = lessonsMap["grammar/clauses-and-agreement"];
    expect(entry.totalAnswered).toBe(4);
    expect(entry.totalCorrect).toBe(3);
    expect(entry.mastery).toBe("proficient");
  });

  it("generates a valid raw + SHA-256 hashed nonce pair for Google Identity Services", async () => {
    const { rawNonce, hashedNonce } = await generateGoogleNoncePair();
    expect(rawNonce).toMatch(/^[0-9a-f]{64}$/);
    expect(hashedNonce).toMatch(/^[0-9a-f]{64}$/);
    expect(hashedNonce).not.toBe(rawNonce);
  });

  it("checks admin email case-insensitively", () => {
    expect(isAdminEmail("adil.akimshe@gmail.com")).toBe(true);
    expect(isAdminEmail(" ADIL.AKIMSHE@GMAIL.COM ")).toBe(true);
    expect(isAdminEmail("student@example.com")).toBe(false);
    expect(isAdminEmail(null)).toBe(false);
  });

  it("round-trips PracticeItems through Supabase rows and validates bulk JSON imports", () => {
    const firstLesson = getAllLessons()[0];
    const item: PracticeItem = {
      unitSlug: firstLesson.unitSlug,
      lessonSlug: firstLesson.slug,
      question: firstLesson.questions[0],
    };

    const row = toQuestionRow(item, "draft");
    expect(row.status).toBe("draft");
    const managed = parseManagedQuestionRows([row]);
    expect(managed).toHaveLength(1);
    expect(managed[0].status).toBe("draft");
    const parsedBack = parseQuestionRows([row]);
    expect(parsedBack).toHaveLength(1);
    expect(parsedBack[0].question.id).toBe(item.question.id);

    const bulk = validateBulkImportJson(
      JSON.stringify([
        { ...item.question, id: "bulk-test-01" },
        { id: "broken-01", type: "mcq" },
      ]),
      item.unitSlug,
      item.lessonSlug
    );
    expect(bulk.valid).toHaveLength(1);
    expect(bulk.valid[0].question.id).toBe("bulk-test-01");
    expect(bulk.errors).toHaveLength(1);
  });

  it("extracts exact sentences and highlights mined words cleanly", () => {
    const text =
      "Dr. Lin warned that runoff increases. At 7.5 p.m., precarious bridges closed! Did residents evacuate?";
    const precariousIdx = text.indexOf("precarious");
    expect(extractSentenceAtOffset(text, precariousIdx)).toBe(
      "At 7.5 p.m., precarious bridges closed!"
    );

    const warnedIdx = text.indexOf("warned");
    expect(extractSentenceAtOffset(text, warnedIdx)).toBe(
      "Dr. Lin warned that runoff increases."
    );

    const tokens = tokenizeText("Self-healing concrete works.");
    expect(tokens.filter((t) => t.isWord).map((t) => t.text)).toEqual([
      "Self-healing",
      "concrete",
      "works",
    ]);

    const highlighted = highlightWordInSentence(
      "Its survival remains precarious today.",
      "precarious"
    );
    expect(highlighted).toEqual([
      { text: "Its survival remains ", highlighted: false },
      { text: "precarious", highlighted: true },
      { text: " today.", highlighted: false },
    ]);
  });

  it("orders Word Bank flashcards weakest-first with Bad/Okay/Good ratings and no daily limit", () => {
    const baseCard = (id: string, strength: number, lastReviewedAt?: string) => ({
      id,
      word: id,
      sentence: `Example sentence with ${id}.`,
      meaning: `Meaning of ${id}`,
      createdAt: "2026-12-30T10:00:00Z",
      strength,
      reviewCount: strength,
      lastReviewedAt,
    });

    const strong = baseCard("strong", 5, "2026-12-30T10:00:00Z");
    const okay = baseCard("okay", 2, "2026-12-30T10:00:00Z");
    const weak = baseCard("weak", 0);

    // First card in a session is always the weakest
    expect(pickNextVocabCard([strong, okay, weak], [])?.id).toBe("weak");

    // Ratings adjust strength cleanly
    const afterBad = applyVocabRating(strong, "bad", "2026-12-30T12:00:00Z");
    expect(afterBad.strength).toBe(0);
    expect(afterBad.reviewCount).toBe(6);

    const afterOkay = applyVocabRating(weak, "okay", "2026-12-30T12:00:00Z");
    expect(afterOkay.strength).toBe(1);

    const afterGood = applyVocabRating(weak, "good", "2026-12-30T12:00:00Z");
    expect(afterGood.strength).toBe(3);

    // Never repeats immediately when multiple cards exist, and keeps serving endlessly
    const next = pickNextVocabCard(
      [afterBad, okay, afterGood],
      [afterBad.id],
      () => 0.1
    );
    expect(next).not.toBeNull();
    expect(next?.id).not.toBe(afterBad.id);
  });
});
