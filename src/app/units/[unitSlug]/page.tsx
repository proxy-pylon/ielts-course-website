import { notFound } from "next/navigation";
import { UnitDetailView } from "@/components/dashboard/UnitDetailView";
import {
  getAllUnits,
  getLessonsByUnit,
  getUnitBySlug,
} from "@/lib/content-loader";

export function generateStaticParams() {
  return getAllUnits().map((unit) => ({ unitSlug: unit.slug }));
}

export default async function UnitPage({
  params,
}: {
  params: Promise<{ unitSlug: string }>;
}) {
  const { unitSlug } = await params;
  const unit = getUnitBySlug(unitSlug);
  if (!unit) notFound();

  const lessons = getLessonsByUnit(unit.slug);
  return <UnitDetailView unit={unit} lessons={lessons} />;
}
