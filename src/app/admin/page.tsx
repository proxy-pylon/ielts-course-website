import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { getAllLessons, getAllUnits } from "@/lib/content-loader";

export default function AdminPage() {
  const units = getAllUnits().filter((u) => !u.comingSoon);
  const lessons = getAllLessons();

  return <AdminDashboard units={units} lessons={lessons} />;
}
