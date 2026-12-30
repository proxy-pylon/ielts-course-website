import { notFound } from "next/navigation";
import { PracticeRunner } from "@/components/practice/PracticeRunner";
import { getLesson, getUnitBySlug } from "@/lib/content-loader";
import { loadPracticeItems } from "@/lib/questions-db";

export const dynamic = "force-dynamic";

export default async function PracticeLessonPage({
  params,
}: {
  params: Promise<{ unitSlug: string; lessonSlug: string }>;
}) {
  const { unitSlug, lessonSlug } = await params;
  const unit = getUnitBySlug(unitSlug);
  const lesson = getLesson(unitSlug, lessonSlug);

  if (!unit || !lesson) notFound();

  const items = await loadPracticeItems({
    unitSlug: lesson.unitSlug,
    lessonSlug: lesson.slug,
  });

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
