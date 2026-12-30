import { notFound } from "next/navigation";
import { PracticeRunner } from "@/components/practice/PracticeRunner";
import { getUnitBySlug } from "@/lib/content-loader";
import { loadPracticeItems } from "@/lib/questions-db";

export const dynamic = "force-dynamic";

export default async function PracticeUnitPage({
  params,
}: {
  params: Promise<{ unitSlug: string }>;
}) {
  const { unitSlug } = await params;
  const unit = getUnitBySlug(unitSlug);
  if (!unit || unit.comingSoon) notFound();

  const items = await loadPracticeItems({ unitSlug: unit.slug });
  if (items.length === 0) notFound();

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
