import { notFound } from "next/navigation";
import {
  PracticeRunner,
  type PracticeItem,
} from "@/components/practice/PracticeRunner";
import {
  getAllUnits,
  getLessonsByUnit,
  getUnitBySlug,
} from "@/lib/content-loader";

export function generateStaticParams() {
  return getAllUnits().map((unit) => ({ unitSlug: unit.slug }));
}

export default async function PracticeUnitPage({
  params,
}: {
  params: Promise<{ unitSlug: string }>;
}) {
  const { unitSlug } = await params;
  const unit = getUnitBySlug(unitSlug);
  if (!unit) notFound();

  const lessons = getLessonsByUnit(unit.slug);
  const items: PracticeItem[] = lessons.flatMap((lesson) =>
    lesson.questions.map((question) => ({
      question,
      unitSlug: lesson.unitSlug,
      lessonSlug: lesson.slug,
    }))
  );

  return (
    <PracticeRunner
      title={unit.title}
      backHref="/"
      backLabel="All Skills"
      items={items}
      mode="endless"
    />
  );
}
