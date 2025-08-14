import { AuthGuard } from "@/lib/auth";
import { DashboardHeader } from "@/components/dashboard-header";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <div className="flex min-h-screen flex-col">
        <DashboardHeader />
        <main className="flex-1">{children}</main>
      </div>
    </AuthGuard>
  );
}
