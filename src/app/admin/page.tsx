import { redirect } from "next/navigation";
import { isUserAdmin } from "@/lib/adminAuth";
import AdminDashboardClient from "./AdminDashboardClient";

export default async function AdminPage() {
  const isAdmin = await isUserAdmin();

  if (!isAdmin) {
    redirect("/admin/login");
  }

  return <AdminDashboardClient />;
}
