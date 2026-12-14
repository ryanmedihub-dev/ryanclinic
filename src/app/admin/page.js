import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/adminAuth";
import AdminDashboardClient from "@/components/AdminDashboardClient";

export const metadata = {
  title: "Admin Dashboard | Ryan Clinic",
  robots: { index: false, follow: false },
};

async function ProtectedAdminContent() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return <AdminDashboardClient adminEmail={session.email} />;
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#f7f5f2] text-sm font-medium text-[#302658]">
          Verifying admin session…
        </div>
      }
    >
      <ProtectedAdminContent />
    </Suspense>
  );
}
