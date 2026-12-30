import { describe, expect, it } from "vitest";
import fs from "fs";
import path from "path";
import { getAllLessons, getAllUnits } from "@/lib/content-loader";
import { normalizeUnitSlug } from "@/lib/schemas/content";

describe("IELTS content integrity", () => {
  it("loads all 6 IELTS curriculum pillars with valid metadata", () => {
    const units = getAllUnits();
    expect(units.map((u) => u.slug)).toEqual([
      "listening",
      "reading",
      "writing",
      "speaking",
      "grammar",
      "vocabulary",
    ]);
    expect(units.find((u) => u.slug === "listening")?.comingSoon).toBeFalsy();
    expect(units.find((u) => u.slug === "speaking")?.comingSoon).toBe(true);
  });

  it("validates every lesson and ensures unique question IDs across the entire bank", () => {
    const lessons = getAllLessons();
    expect(lessons.length).toBeGreaterThanOrEqual(12);

    const seenIds = new Set<string>();
    const seenLessonKeys = new Set<string>();

    for (const lesson of lessons) {
      const lessonKey = `${lesson.unitSlug}/${lesson.slug}`;
      expect(seenLessonKeys.has(lessonKey)).toBe(false);
      seenLessonKeys.add(lessonKey);

      for (const question of lesson.questions) {
        expect(seenIds.has(question.id)).toBe(false);
        seenIds.add(question.id);
        if (question.type === "listening-gapfill" && question.audioUrl.startsWith("/")) {
          const filePath = path.join(process.cwd(), "public", question.audioUrl);
          expect(fs.existsSync(filePath)).toBe(true);
        }
      }
    }
  });

  it("ensures every active unit has at least one lesson", () => {
    const units = getAllUnits().filter((u) => !u.comingSoon);
    const lessons = getAllLessons();
    for (const unit of units) {
      const unitLessons = lessons.filter((l) => l.unitSlug === unit.slug);
      expect(unitLessons.length).toBeGreaterThan(0);
    }
  });

  it("normalizes legacy unit slugs to preserve existing saved attempts", () => {
    expect(normalizeUnitSlug("reading-tfng")).toBe("reading");
    expect(normalizeUnitSlug("linking-words")).toBe("writing");
    expect(normalizeUnitSlug("punctuation")).toBe("grammar");
    expect(normalizeUnitSlug("vocabulary")).toBe("vocabulary");
    expect(normalizeUnitSlug("unknown-unit")).toBeNull();
  });
});
