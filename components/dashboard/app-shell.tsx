import { Sidebar } from "@/components/dashboard/sidebar";
import { Topbar } from "@/components/dashboard/topbar";

interface AppShellProps {
  activePath: string;
  searchPlaceholder: string;
  children: React.ReactNode;
}

export function AppShell({ activePath, searchPlaceholder, children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Sidebar activePath={activePath} />
      <Topbar searchPlaceholder={searchPlaceholder} />
      <main className="px-6 py-8 lg:ml-64 lg:px-10">{children}</main>
    </div>
  );
}
