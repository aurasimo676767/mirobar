import { redirect } from "next/navigation";
import { verifySession } from "@/lib/session";
import { getSiteConfig } from "@/lib/config-store";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  if (!(await verifySession())) {
    redirect("/admin/login");
  }

  const config = await getSiteConfig();
  const { saved } = await searchParams;

  return (
    <main className="min-h-screen px-5 py-10 sm:py-14 flex flex-col items-center">
      <div className="w-full max-w-lg">
        <AdminDashboard config={config} justSaved={saved === "1"} />
      </div>
    </main>
  );
}
