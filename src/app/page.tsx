import { CourseDashboard } from "@/components/dashboard/CourseDashboard";
import { getAllLessons, getAllUnits } from "@/lib/content-loader";

export default function HomePage() {
  const units = getAllUnits();
  const lessons = getAllLessons();

  return <CourseDashboard units={units} lessons={lessons} />;
}
