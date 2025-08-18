import { AuthWrapper } from "@/components/auth-wrapper";
import { DashboardHeader } from "@/components/dashboard-header";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthWrapper>
      <div className="flex min-h-screen flex-col">
        <DashboardHeader />
        <main className="flex-1">{children}</main>
      </div>
    </AuthWrapper>
  );
}
