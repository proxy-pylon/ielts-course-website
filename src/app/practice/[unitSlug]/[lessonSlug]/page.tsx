import { notFound } from "next/navigation";
import {
  PracticeRunner,
  type PracticeItem,
} from "@/components/practice/PracticeRunner";
import { getAllLessons, getLesson, getUnitBySlug } from "@/lib/content-loader";

export function generateStaticParams() {
  return getAllLessons().map((lesson) => ({
    unitSlug: lesson.unitSlug,
    lessonSlug: lesson.slug,
  }));
}

export default async function PracticeLessonPage({
  params,
}: {
  params: Promise<{ unitSlug: string; lessonSlug: string }>;
}) {
  const { unitSlug, lessonSlug } = await params;
  const unit = getUnitBySlug(unitSlug);
  const lesson = getLesson(unitSlug, lessonSlug);

  if (!unit || !lesson) notFound();

  const items: PracticeItem[] = lesson.questions.map((question) => ({
    question,
    unitSlug: lesson.unitSlug,
    lessonSlug: lesson.slug,
  }));

  return (
    <PracticeRunner
      title={lesson.title}
      backHref={`/units/${unit.slug}`}
      backLabel={`Back to ${unit.shortTitle}`}
      items={items}
      studyTip={lesson.studyTip}
      mode="endless"
    />
  );
}
